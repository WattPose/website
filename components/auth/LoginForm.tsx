'use client'

import { useState } from 'react'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'

const emailSchema = z.string().email('Bitte eine gültige E-Mail-Adresse eingeben.')

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const result = emailSchema.safeParse(email)
    if (!result.success) {
      setError(result.error.errors[0].message)
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    setLoading(false)

    if (authError) {
      // Don't reveal whether an email is on the whitelist
      setError('Anmeldung fehlgeschlagen. Bitte versuche es erneut.')
      return
    }

    setSent(true)
  }

  if (sent) {
    return (
      <div className="text-center py-4">
        <div className="text-4xl mb-3">📬</div>
        <p className="font-semibold text-club-dark">Magic-Link gesendet!</p>
        <p className="text-primary-700 text-sm mt-1">
          Prüfe deine E-Mails und klicke auf den Link, um dich anzumelden.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-primary-900 mb-1">
          E-Mail-Adresse
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="deine@email.de"
          required
          autoComplete="email"
          className="w-full px-4 py-2.5 border border-cream-300 rounded-lg bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition text-sm text-club-dark"
        />
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-accent-600 hover:bg-accent-700 disabled:bg-accent-400 text-white font-semibold py-2.5 px-4 rounded-lg transition text-sm"
      >
        {loading ? 'Wird gesendet…' : 'Magic-Link senden'}
      </button>
    </form>
  )
}
