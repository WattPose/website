import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { CreateRideForm } from '@/components/rides/CreateRideForm'

export const metadata = { title: 'Neue Ausfahrt – Buckel Beißer' }

export default async function NewRidePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-primary-950 mb-6">Neue Ausfahrt erstellen</h1>
      <div className="bg-white rounded-xl border border-cream-200 p-6">
        <CreateRideForm />
      </div>
    </div>
  )
}
