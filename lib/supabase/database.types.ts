export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

// Mirrors GenericRelationship from @supabase/supabase-js so we stay dependency-free in types
type Rel = {
  foreignKeyName: string
  columns: string[]
  isOneToOne?: boolean
  referencedRelation: string
  referencedColumns: string[]
}

export type Database = {
  public: {
    Tables: {
      allowed_emails: {
        Row:    { email: string; created_at: string }
        Insert: { email: string; created_at?: string }
        Update: { email?: string; created_at?: string }
        Relationships: Rel[]
      }
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          is_admin: boolean
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          is_admin?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          is_admin?: boolean
          created_at?: string
        }
        Relationships: []
      }
      ride_events: {
        Row: {
          id: string
          title: string
          description: string | null
          created_by: string
          status: 'draft' | 'voting' | 'scheduled' | 'archived'
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          created_by: string
          status?: 'draft' | 'voting' | 'scheduled' | 'archived'
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          created_by?: string
          status?: 'draft' | 'voting' | 'scheduled' | 'archived'
          created_at?: string
        }
        Relationships: [
          { foreignKeyName: 'ride_events_created_by_fkey'; columns: ['created_by']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] }
        ]
      }
      ride_dates: {
        Row:    { id: string; ride_id: string; proposed_date: string; created_at: string }
        Insert: { id?: string; ride_id: string; proposed_date: string; created_at?: string }
        Update: { id?: string; ride_id?: string; proposed_date?: string; created_at?: string }
        Relationships: [
          { foreignKeyName: 'ride_dates_ride_id_fkey'; columns: ['ride_id']; isOneToOne: false; referencedRelation: 'ride_events'; referencedColumns: ['id'] }
        ]
      }
      date_votes: {
        Row:    { id: string; user_id: string; date_id: string; created_at: string }
        Insert: { id?: string; user_id: string; date_id: string; created_at?: string }
        Update: { id?: string; user_id?: string; date_id?: string; created_at?: string }
        Relationships: [
          { foreignKeyName: 'date_votes_user_id_fkey'; columns: ['user_id']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] },
          { foreignKeyName: 'date_votes_date_id_fkey'; columns: ['date_id']; isOneToOne: false; referencedRelation: 'ride_dates'; referencedColumns: ['id'] }
        ]
      }
      routes: {
        Row: {
          id: string
          ride_id: string
          name: string
          gpx_storage_path: string
          uploaded_by: string
          created_at: string
        }
        Insert: {
          id?: string
          ride_id: string
          name: string
          gpx_storage_path: string
          uploaded_by: string
          created_at?: string
        }
        Update: {
          id?: string
          ride_id?: string
          name?: string
          gpx_storage_path?: string
          uploaded_by?: string
          created_at?: string
        }
        Relationships: [
          { foreignKeyName: 'routes_ride_id_fkey'; columns: ['ride_id']; isOneToOne: false; referencedRelation: 'ride_events'; referencedColumns: ['id'] },
          { foreignKeyName: 'routes_uploaded_by_fkey'; columns: ['uploaded_by']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] }
        ]
      }
      route_votes: {
        Row:    { id: string; user_id: string; route_id: string; created_at: string }
        Insert: { id?: string; user_id: string; route_id: string; created_at?: string }
        Update: { id?: string; user_id?: string; route_id?: string; created_at?: string }
        Relationships: [
          { foreignKeyName: 'route_votes_user_id_fkey'; columns: ['user_id']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] },
          { foreignKeyName: 'route_votes_route_id_fkey'; columns: ['route_id']; isOneToOne: false; referencedRelation: 'routes'; referencedColumns: ['id'] }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
