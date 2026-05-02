import Image from 'next/image'
import { LoginForm } from '@/components/auth/LoginForm'

export const metadata = {
  title: 'Anmelden – Buckel Beißer',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo + club name */}
        <div className="flex flex-col items-center mb-8">
          <Image
            src="/Buckel-Beisser-Logo.jpeg"
            alt="Buckel Beißer Logo"
            width={140}
            height={140}
            className="rounded-full shadow-2xl mb-4 object-cover ring-4 ring-cream-200/30"
            priority
          />
          <h1 className="text-cream-100 text-3xl font-bold tracking-tight">Buckel Beißer</h1>
          <p className="text-primary-300 mt-1 text-sm tracking-wide">
            Bucklige Welt · NÖ · Nur für Mitglieder
          </p>
        </div>

        {/* Login card */}
        <div className="bg-cream-50 rounded-2xl shadow-2xl p-8 border border-cream-200">
          <h2 className="text-club-dark text-xl font-semibold mb-1">Anmelden</h2>
          <p className="text-primary-700 text-sm mb-6">
            Du erhältst einen Magic-Link per E-Mail — kein Passwort nötig.
          </p>
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
