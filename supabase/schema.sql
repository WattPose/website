-- ================================================================
-- Buckel Beißer – Supabase Schema Migration
-- Run once in: Supabase Dashboard → SQL Editor → New query
-- ================================================================


-- ================================================================
-- 1. TABLES
-- ================================================================

-- Club email whitelist — only these addresses may sign up
CREATE TABLE public.allowed_emails (
  email      TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User profiles, one row per auth.users entry
CREATE TABLE public.profiles (
  id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email      TEXT NOT NULL,
  full_name  TEXT,
  avatar_url TEXT,
  is_admin   BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ride events (the top-level planning objects)
CREATE TABLE public.ride_events (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT        NOT NULL,
  description TEXT,
  created_by  UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status      TEXT        NOT NULL DEFAULT 'draft'
                          CHECK (status IN ('draft','voting','scheduled','archived')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Candidate dates for a ride (admins add these)
CREATE TABLE public.ride_dates (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  ride_id       UUID        NOT NULL REFERENCES public.ride_events(id) ON DELETE CASCADE,
  proposed_date TIMESTAMPTZ NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Date votes — users pick as many dates as they can make
CREATE TABLE public.date_votes (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID        NOT NULL REFERENCES public.profiles(id)   ON DELETE CASCADE,
  date_id    UUID        NOT NULL REFERENCES public.ride_dates(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, date_id)
);

-- GPX route proposals uploaded by members
CREATE TABLE public.routes (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  ride_id          UUID        NOT NULL REFERENCES public.ride_events(id) ON DELETE CASCADE,
  name             TEXT        NOT NULL,
  gpx_storage_path TEXT        NOT NULL,
  uploaded_by      UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Route votes — each user picks exactly one route per ride
CREATE TABLE public.route_votes (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  route_id   UUID        NOT NULL REFERENCES public.routes(id)   ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, route_id)
);


-- ================================================================
-- 2. INDEXES
-- ================================================================

CREATE INDEX ON public.ride_events (status);
CREATE INDEX ON public.ride_events (created_by);
CREATE INDEX ON public.ride_dates  (ride_id);
CREATE INDEX ON public.date_votes  (date_id);
CREATE INDEX ON public.date_votes  (user_id);
CREATE INDEX ON public.routes      (ride_id);
CREATE INDEX ON public.route_votes (route_id);
CREATE INDEX ON public.route_votes (user_id);


-- ================================================================
-- 3. AUTH TRIGGER
--    Fires after every new auth.users insert.
--    • Rejects signup if email is not in allowed_emails.
--    • Creates the matching profiles row automatically.
-- ================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.allowed_emails WHERE email = NEW.email
  ) THEN
    RAISE EXCEPTION 'Die E-Mail-Adresse % ist nicht für den Verein freigegeben.', NEW.email;
  END IF;

  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data ->> 'full_name',
    NEW.raw_user_meta_data ->> 'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ================================================================
-- 4. SINGLE-VOTE ENFORCEMENT FOR ROUTES
--    Before inserting a route vote, remove any existing vote the
--    user already cast for a different route on the same ride.
-- ================================================================

CREATE OR REPLACE FUNCTION public.enforce_single_route_vote()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  DELETE FROM public.route_votes
  WHERE  user_id  = NEW.user_id
  AND    route_id IN (
    SELECT r.id
    FROM   public.routes r
    WHERE  r.ride_id = (SELECT ride_id FROM public.routes WHERE id = NEW.route_id)
  )
  AND route_id <> NEW.route_id;

  RETURN NEW;
END;
$$;

CREATE TRIGGER before_route_vote_insert
  BEFORE INSERT ON public.route_votes
  FOR EACH ROW EXECUTE FUNCTION public.enforce_single_route_vote();


-- ================================================================
-- 5. ROW LEVEL SECURITY
-- ================================================================

ALTER TABLE public.allowed_emails ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ride_events     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ride_dates      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.date_votes      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.routes          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.route_votes     ENABLE ROW LEVEL SECURITY;

-- allowed_emails: no client access (managed via Supabase dashboard only)
CREATE POLICY "no_client_access" ON public.allowed_emails
  FOR ALL USING (FALSE);

-- profiles: all members can read; users can only update their own row
CREATE POLICY "members_read_profiles"   ON public.profiles
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "users_update_own_profile" ON public.profiles
  FOR UPDATE USING     (auth.uid() = id)
  WITH CHECK           (auth.uid() = id);

-- ride_events: all members read; admins write
CREATE POLICY "members_read_rides"   ON public.ride_events
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "admins_insert_rides"  ON public.ride_events
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin)
  );

CREATE POLICY "admins_update_rides"  ON public.ride_events
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin)
  );

CREATE POLICY "admins_delete_rides"  ON public.ride_events
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin)
  );

-- ride_dates: all members read; admins write
CREATE POLICY "members_read_dates"   ON public.ride_dates
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "admins_manage_dates"  ON public.ride_dates
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin)
  );

-- date_votes: all members read; users manage only their own votes
CREATE POLICY "members_read_date_votes"  ON public.date_votes
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "users_insert_date_votes"  ON public.date_votes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users_delete_date_votes"  ON public.date_votes
  FOR DELETE USING (auth.uid() = user_id);

-- routes: all members read; authenticated users upload; uploader or admin deletes
CREATE POLICY "members_read_routes"      ON public.routes
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "members_upload_routes"    ON public.routes
  FOR INSERT WITH CHECK (auth.uid() = uploaded_by);

CREATE POLICY "owner_or_admin_delete_route" ON public.routes
  FOR DELETE USING (
    auth.uid() = uploaded_by OR
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin)
  );

-- route_votes: all members read; users manage only their own votes
CREATE POLICY "members_read_route_votes" ON public.route_votes
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "users_insert_route_votes" ON public.route_votes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users_delete_route_votes" ON public.route_votes
  FOR DELETE USING (auth.uid() = user_id);


-- ================================================================
-- 6. STORAGE BUCKET FOR GPX FILES
--    Files are stored as: {user_id}/{uuid}.gpx
-- ================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('gpx-routes', 'gpx-routes', FALSE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "members_upload_gpx" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'gpx-routes' AND
    auth.role() = 'authenticated'
  );

CREATE POLICY "members_read_gpx" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'gpx-routes' AND
    auth.role() = 'authenticated'
  );

CREATE POLICY "owner_or_admin_delete_gpx" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'gpx-routes' AND (
      auth.uid()::TEXT = (string_to_array(name, '/'))[1] OR
      EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin)
    )
  );


-- ================================================================
-- 7. BOOTSTRAP: add your own email as the first allowed + admin
--
--    Replace the email below, then run AFTER the schema is created:
--
--    INSERT INTO public.allowed_emails (email) VALUES ('deine@email.de');
--
--    After your first login, promote yourself to admin:
--
--    UPDATE public.profiles SET is_admin = TRUE WHERE email = 'deine@email.de';
--
-- ================================================================
