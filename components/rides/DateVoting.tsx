'use client'

import { useTransition } from 'react'
import { toggleDateVote } from '@/lib/actions/votes'

export type DateWithVotes = {
  id: string
  proposed_date: string
  date_votes: { user_id: string }[]
}

interface Props {
  dates: DateWithVotes[]
  userId: string
  rideId: string
}

function fmt(dateStr: string) {
  return new Intl.DateTimeFormat('de-AT', {
    weekday: 'long', day: 'numeric', month: 'long',
    year: 'numeric', hour: '2-digit', minute: '2-digit',
  }).format(new Date(dateStr))
}

export function DateVoting({ dates, userId, rideId }: Props) {
  const [isPending, startTransition] = useTransition()
  const maxVotes = Math.max(0, ...dates.map(d => d.date_votes.length))

  return (
    <div className="space-y-2">
      {dates.map(date => {
        const count = date.date_votes.length
        const voted = date.date_votes.some(v => v.user_id === userId)
        const isTop = count > 0 && count === maxVotes

        return (
          <div
            key={date.id}
            className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
              isTop ? 'border-primary-400 bg-primary-50' : 'border-cream-200 bg-white'
            }`}
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-primary-900 text-sm leading-snug">{fmt(date.proposed_date)}</p>
              <p className="text-xs text-primary-500 mt-0.5">
                {count} {count === 1 ? 'Stimme' : 'Stimmen'}
                {isTop && count > 0 && <span className="ml-2 text-primary-700 font-semibold">· Favorit</span>}
              </p>
              <div className="mt-2 h-1.5 bg-cream-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 rounded-full transition-all duration-300"
                  style={{ width: maxVotes > 0 ? `${(count / maxVotes) * 100}%` : '0%' }}
                />
              </div>
            </div>

            <form action={() => startTransition(() => toggleDateVote(date.id, rideId))}>
              <button
                type="submit"
                disabled={isPending}
                className={`shrink-0 min-w-[88px] min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-60 ${
                  voted
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-cream-100 text-primary-700 hover:bg-primary-100 border border-cream-300'
                }`}
              >
                {voted ? '✓ Ich kann' : 'Ich kann'}
              </button>
            </form>
          </div>
        )
      })}
    </div>
  )
}
