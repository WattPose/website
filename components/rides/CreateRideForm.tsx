'use client'

import { useState, useTransition } from 'react'
import { createRide } from '@/lib/actions/rides'

export function CreateRideForm() {
  const [dates, setDates] = useState<string[]>([''])
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function addDate() { setDates(prev => [...prev, '']) }
  function removeDate(i: number) { setDates(prev => prev.filter((_, j) => j !== i)) }
  function updateDate(i: number, v: string) { setDates(prev => prev.map((d, j) => j === i ? v : d)) }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const formData = new FormData(e.currentTarget)
    dates.forEach(d => { if (d) formData.append('dates', d) })
    startTransition(async () => {
      const result = await createRide(formData)
      if (result?.error) setError(result.error)
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-1">Titel *</label>
        <input
          name="title"
          type="text"
          required
          maxLength={100}
          placeholder="z.B. Frühjahrsausfahrt Bucklige Welt"
          className="w-full px-4 py-2.5 border border-cream-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition text-sm"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-1">Beschreibung</label>
        <textarea
          name="description"
          rows={3}
          maxLength={500}
          placeholder="Kurze Beschreibung der Ausfahrt…"
          className="w-full px-4 py-2.5 border border-cream-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition text-sm resize-none"
        />
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-1">Status</label>
        <select
          name="status"
          defaultValue="voting"
          className="w-full px-4 py-2.5 border border-cream-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition text-sm bg-white"
        >
          <option value="draft">Entwurf (noch nicht sichtbar)</option>
          <option value="voting">Abstimmung läuft</option>
          <option value="scheduled">Geplant (Termin fixiert)</option>
        </select>
      </div>

      {/* Date proposals */}
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Terminvorschläge
        </label>
        <div className="space-y-2">
          {dates.map((date, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input
                type="datetime-local"
                value={date}
                onChange={e => updateDate(i, e.target.value)}
                className="flex-1 px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition text-base sm:text-sm"
              />
              {dates.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeDate(i)}
                  aria-label="Termin entfernen"
                  className="w-11 h-11 flex items-center justify-center rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors text-xl font-bold shrink-0"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addDate}
          className="mt-2 min-h-[44px] px-2 text-sm text-primary-600 hover:text-primary-800 font-medium"
        >
          + Weiteren Termin hinzufügen
        </button>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-accent-600 hover:bg-accent-700 disabled:bg-accent-400 text-white font-semibold py-2.5 px-4 rounded-lg transition text-sm"
      >
        {isPending ? 'Wird erstellt…' : 'Ausfahrt erstellen'}
      </button>
    </form>
  )
}
