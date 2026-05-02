'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function toggleDateVote(dateId: string, rideId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: existing } = await supabase
    .from('date_votes')
    .select('id')
    .eq('user_id', user.id)
    .eq('date_id', dateId)
    .single()

  if (existing) {
    await supabase.from('date_votes').delete().eq('user_id', user.id).eq('date_id', dateId)
  } else {
    await supabase.from('date_votes').insert({ user_id: user.id, date_id: dateId })
  }

  revalidatePath(`/rides/${rideId}`)
}

export async function castRouteVote(routeId: string, rideId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Check if the user already voted for this exact route (toggle off)
  const { data: existing } = await supabase
    .from('route_votes')
    .select('id')
    .eq('user_id', user.id)
    .eq('route_id', routeId)
    .single()

  // Remove all existing route votes for this ride
  const { data: rideRoutes } = await supabase
    .from('routes')
    .select('id')
    .eq('ride_id', rideId)

  if (rideRoutes && rideRoutes.length > 0) {
    await supabase
      .from('route_votes')
      .delete()
      .eq('user_id', user.id)
      .in('route_id', rideRoutes.map(r => r.id))
  }

  // Only re-insert if it wasn't already selected (toggle behaviour)
  if (!existing) {
    await supabase.from('route_votes').insert({ user_id: user.id, route_id: routeId })
  }

  revalidatePath(`/rides/${rideId}`)
}
