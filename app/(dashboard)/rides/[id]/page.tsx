import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { DateVoting } from '@/components/rides/DateVoting'
import { RouteCard, type RouteWithDetails } from '@/components/rides/RouteCard'
import { RouteUploadForm } from '@/components/routes/RouteUploadForm'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase.from('ride_events').select('title').eq('id', id).single()
  return { title: data ? `${data.title} – Buckel Beißer` : 'Ausfahrt' }
}

const STATUS_LABELS: Record<string, string> = {
  draft: 'Entwurf', voting: 'Abstimmung', scheduled: 'Geplant', archived: 'Archiviert',
}
const STATUS_COLORS: Record<string, string> = {
  draft:     'bg-cream-100 text-primary-700',
  voting:    'bg-accent-100 text-accent-800',
  scheduled: 'bg-primary-100 text-primary-800',
  archived:  'bg-gray-100 text-gray-500',
}

export default async function RidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: rideId } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [{ data: ride }, { data: profile }, { data: dates }, { data: routes }] = await Promise.all([
    supabase.from('ride_events').select('*').eq('id', rideId).single(),
    supabase.from('profiles').select('is_admin').eq('id', user.id).single(),
    supabase.from('ride_dates').select('*, date_votes(user_id)').eq('ride_id', rideId).order('proposed_date'),
    supabase.from('routes').select('*, profiles(full_name), route_votes(user_id)').eq('ride_id', rideId).order('created_at'),
  ])

  if (!ride) notFound()

  const routeList = (routes ?? []) as RouteWithDetails[]
  const maxVotes = Math.max(0, ...routeList.map(r => r.route_votes.length))
  const userVotedRouteId = routeList.find(r => r.route_votes.some(v => v.user_id === user.id))?.id

  return (
    <div className="max-w-2xl space-y-8">
      {/* Back link */}
      <Link href="/dashboard" className="text-sm text-primary-600 hover:text-primary-800 font-medium">
        ← Alle Ausfahrten
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <h1 className="text-2xl font-bold text-primary-950">{ride.title}</h1>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[ride.status] ?? STATUS_COLORS.draft}`}>
            {STATUS_LABELS[ride.status] ?? ride.status}
          </span>
        </div>
        {ride.description && (
          <p className="text-primary-700 mt-2 text-sm leading-relaxed">{ride.description}</p>
        )}
      </div>

      {/* Date voting */}
      {dates && dates.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-primary-900 mb-3">🗓 Terminabstimmung</h2>
          <DateVoting
            dates={dates as Parameters<typeof DateVoting>[0]['dates']}
            userId={user.id}
            rideId={rideId}
          />
        </section>
      )}

      {/* Routes */}
      <section>
        <h2 className="text-lg font-semibold text-primary-900 mb-3">🚴 Streckenvorschläge</h2>

        {routeList.length > 0 && (
          <div className="space-y-3 mb-4">
            {routeList.map(route => (
              <RouteCard
                key={route.id}
                route={route}
                rideId={rideId}
                maxVotes={maxVotes}
                userVotedRouteId={userVotedRouteId}
              />
            ))}
          </div>
        )}

        {routeList.length === 0 && (
          <div className="bg-white rounded-xl border border-cream-200 p-6 text-center mb-4">
            <p className="text-primary-500 text-sm">Noch keine Strecke vorgeschlagen. Sei der Erste!</p>
          </div>
        )}

        <h3 className="text-sm font-semibold text-primary-800 mb-2">Strecke vorschlagen</h3>
        <RouteUploadForm rideId={rideId} />
      </section>
    </div>
  )
}
