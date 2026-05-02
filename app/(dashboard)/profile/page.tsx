import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export const metadata = { title: 'Mein Profil – Buckel Beißer' }

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, is_admin')
    .eq('id', user.id)
    .single()

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-primary-950 mb-6">Mein Profil</h1>
      <div className="bg-white rounded-xl border border-cream-200 divide-y divide-cream-100">
        <div className="px-6 py-4">
          <p className="text-xs font-medium text-primary-500 uppercase tracking-wide mb-0.5">E-Mail</p>
          <p className="text-primary-950">{user.email}</p>
        </div>
        <div className="px-6 py-4">
          <p className="text-xs font-medium text-primary-500 uppercase tracking-wide mb-0.5">Name</p>
          <p className="text-primary-950">{profile?.full_name ?? '–'}</p>
        </div>
        <div className="px-6 py-4">
          <p className="text-xs font-medium text-primary-500 uppercase tracking-wide mb-0.5">Rolle</p>
          <p className="text-primary-950">
            {profile?.is_admin ? '⭐ Administrator' : 'Mitglied'}
          </p>
        </div>
      </div>
    </div>
  )
}
