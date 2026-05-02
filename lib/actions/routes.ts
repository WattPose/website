'use server'

import { randomUUID } from 'crypto'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2 MB

export async function uploadRoute(
  formData: FormData,
  rideId: string
): Promise<{ error: string } | undefined> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const file = formData.get('gpx') as File | null
  const name = (formData.get('name') as string | null)?.trim()

  if (!file || file.size === 0) return { error: 'Bitte wähle eine GPX-Datei aus.' }
  if (!name)                     return { error: 'Bitte gib einen Streckennamen ein.' }
  if (file.size > MAX_FILE_SIZE) return { error: 'Die Datei darf maximal 2 MB groß sein.' }
  if (!file.name.toLowerCase().endsWith('.gpx')) return { error: 'Nur .gpx-Dateien sind erlaubt.' }

  // Content-level GPX check
  const content = await file.text()
  if (!content.includes('<gpx') && !content.includes('<trk')) {
    return { error: 'Die Datei enthält keinen gültigen GPX-Inhalt.' }
  }

  const uuid = randomUUID()
  const storagePath = `${user.id}/${uuid}.gpx`

  const { error: uploadError } = await supabase.storage
    .from('gpx-routes')
    .upload(storagePath, new Blob([content], { type: 'application/gpx+xml' }), {
      contentType: 'application/gpx+xml',
      upsert: false,
    })

  if (uploadError) return { error: `Upload fehlgeschlagen: ${uploadError.message}` }

  const { error: dbError } = await supabase.from('routes').insert({
    ride_id: rideId,
    name,
    gpx_storage_path: storagePath,
    uploaded_by: user.id,
  })

  if (dbError) {
    await supabase.storage.from('gpx-routes').remove([storagePath])
    return { error: `Datenbankfehler: ${dbError.message}` }
  }

  revalidatePath(`/rides/${rideId}`)
}
