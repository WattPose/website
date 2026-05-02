import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export const metadata = { title: 'Ausfahrten – Buckel Beißer' }

const STATUS_LABELS: Record<string, string> = {
  draft: 'Entwurf',
  voting: 'Abstimmung läuft',
  scheduled: 'Geplant',
  archived: 'Archiviert',
}

const STATUS_COLORS: Record<string, string> = {
  draft:     'bg-cream-100 text-primary-700',
  voting:    'bg-accent-100 text-accent-800',
  scheduled: 'bg-primary-100 text-primary-800',
  archived:  'bg-gray-100 text-gray-500',
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: rides } = await supabase
    .from('ride_events')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary-950">Ausfahrten</h1>
      </div>

      {rides && rides.length > 0 ? (
        <ul className="space-y-3">
          {rides.map((ride) => (
            <li key={ride.id}>
              <Link
                href={`/rides/${ride.id}`}
                className="flex items-center justify-between gap-3 bg-white rounded-xl border border-cream-200 px-4 py-3 hover:border-primary-300 hover:shadow-sm transition-all active:scale-[0.99]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[ride.status] ?? STATUS_COLORS.draft}`}
                  >
                    {STATUS_LABELS[ride.status] ?? ride.status}
                  </span>
                  <p className="font-medium text-primary-950 truncate">{ride.title}</p>
                </div>
                <svg className="w-4 h-4 text-primary-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="bg-white rounded-xl border border-cream-200 p-10 text-center">
          <p className="text-4xl mb-3">🚵</p>
          <p className="font-semibold text-primary-800">Noch keine Ausfahrten geplant.</p>
          <p className="text-sm text-primary-500 mt-1">Admins können neue Ausfahrten erstellen.</p>
        </div>
      )}
    </div>
  )
}
