'use client'

import { useState, useTransition } from 'react'
import dynamic from 'next/dynamic'
import { castRouteVote } from '@/lib/actions/votes'

const RouteMap = dynamic(
  () => import('@/components/routes/RouteMap').then(m => m.RouteMap),
  { ssr: false, loading: () => <div className="h-56 bg-cream-100 rounded-lg animate-pulse" /> }
)

export type RouteWithDetails = {
  id: string
  name: string
  gpx_storage_path: string
  created_at: string
  profiles: { full_name: string | null } | null
  route_votes: { user_id: string }[]
}

interface Props {
  route: RouteWithDetails
  rideId: string
  maxVotes: number
  userVotedRouteId: string | undefined
}

export function RouteCard({ route, rideId, maxVotes, userVotedRouteId }: Props) {
  const [showMap, setShowMap] = useState(false)
  const [isPending, startTransition] = useTransition()

  const count = route.route_votes.length
  const isTop = count > 0 && count === maxVotes
  const votedThis = userVotedRouteId === route.id

  return (
    <div className={`bg-white rounded-xl border transition-colors overflow-hidden ${
      isTop ? 'border-primary-400' : 'border-cream-200'
    }`}>
      <div className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-primary-900 truncate">{route.name}</p>
            <p className="text-xs text-primary-500 mt-0.5">
              von {route.profiles?.full_name ?? 'Unbekannt'} ·{' '}
              {count} {count === 1 ? 'Stimme' : 'Stimmen'}
              {isTop && count > 0 && <span className="ml-2 text-primary-700 font-semibold">· Favorit</span>}
            </p>
            <div className="mt-2 h-1.5 bg-cream-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent-500 rounded-full transition-all duration-300"
                style={{ width: maxVotes > 0 ? `${(count / maxVotes) * 100}%` : '0%' }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowMap(v => !v)}
              className="flex-1 sm:flex-none min-h-[44px] text-sm font-medium px-3 py-2 rounded-lg border border-primary-200 text-primary-600 hover:bg-primary-50 transition-colors"
            >
              {showMap ? 'Karte ▲' : '🗺 Karte'}
            </button>
            <form className="flex-1 sm:flex-none" action={() => startTransition(() => castRouteVote(route.id, rideId))}>
              <button type="submit" disabled={isPending}
                className={`w-full min-h-[44px] text-sm font-medium px-3 py-2 rounded-lg transition-colors disabled:opacity-60 ${
                  votedThis
                    ? 'bg-accent-600 text-white hover:bg-accent-700'
                    : 'bg-cream-100 text-primary-700 hover:bg-accent-50 border border-cream-300'
                }`}>
                {votedThis ? '✓ Meine Wahl' : 'Wählen'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {showMap && (
        <div className="border-t border-cream-200 p-3">
          <RouteMap gpxPath={route.gpx_storage_path} />
        </div>
      )}
    </div>
  )
}
