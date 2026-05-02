'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const createRideSchema = z.object({
  title: z.string().min(1, 'Titel ist erforderlich').max(100),
  description: z.string().max(500).optional(),
  status: z.enum(['draft', 'voting', 'scheduled', 'archived']).default('draft'),
})

export async function createRide(formData: FormData): Promise<{ error: string } | never> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const result = createRideSchema.safeParse({
    title: formData.get('title'),
    description: (formData.get('description') as string) || undefined,
    status: formData.get('status') || 'draft',
  })
  if (!result.success) {
    return { error: result.error.errors[0].message }
  }

  const { data: ride, error } = await supabase
    .from('ride_events')
    .insert({
      title: result.data.title,
      description: result.data.description ?? null,
      created_by: user.id,
      status: result.data.status,
    })
    .select('id')
    .single()

  if (error || !ride) {
    return { error: 'Fehler beim Erstellen der Ausfahrt.' }
  }

  const rawDates = formData.getAll('dates') as string[]
  const validDates = rawDates.filter(d => d.trim() !== '')
  if (validDates.length > 0) {
    await supabase.from('ride_dates').insert(
      validDates.map(date => ({
        ride_id: ride.id,
        proposed_date: new Date(date).toISOString(),
      }))
    )
  }

  revalidatePath('/dashboard')
  redirect(`/rides/${ride.id}`)
}
