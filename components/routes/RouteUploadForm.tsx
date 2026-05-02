'use client'

import { useRef, useState, useTransition } from 'react'
import { uploadRoute } from '@/lib/actions/routes'

const MAX_SIZE = 2 * 1024 * 1024

export function RouteUploadForm({ rideId }: { rideId: string }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > MAX_SIZE) { setError('Datei darf max. 2 MB groß sein.'); e.target.value = ''; return }
    if (!file.name.toLowerCase().endsWith('.gpx')) { setError('Nur .gpx-Dateien erlaubt.'); e.target.value = ''; return }
    setError(null)
    setFileName(file.name)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const fd = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await uploadRoute(fd, rideId)
      if (result?.error) { setError(result.error) } else { formRef.current?.reset(); setFileName(null) }
    })
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit}
      className="bg-cream-50 rounded-xl border border-cream-200 p-4 space-y-3">
      <div>
        <label className="block text-xs font-medium text-primary-800 mb-1">Streckenname *</label>
        <input
          name="name" type="text" required maxLength={80}
          placeholder="z.B. Rundkurs über den Kirchberg"
          className="w-full px-3 py-3 border border-cream-300 rounded-lg text-base sm:text-sm bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-primary-800 mb-1">GPX-Datei * (max. 2 MB)</label>
        <label className="flex items-center gap-3 px-3 py-2 border border-cream-300 rounded-lg cursor-pointer hover:border-primary-400 bg-white transition-colors">
          <span className="text-xs font-medium text-primary-600 shrink-0">Datei wählen</span>
          <span className="text-xs text-primary-500 truncate">{fileName ?? 'Keine Datei ausgewählt'}</span>
          <input name="gpx" type="file" accept=".gpx" onChange={onFileChange} className="sr-only" required />
        </label>
      </div>

      {error && <p className="text-red-600 text-xs">{error}</p>}

      <button type="submit" disabled={isPending}
        className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-medium py-3 px-4 rounded-lg transition text-sm min-h-[44px]">
        {isPending ? 'Wird hochgeladen…' : 'Strecke hochladen'}
      </button>
    </form>
  )
}
