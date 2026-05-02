'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from '@/lib/supabase/actions'

interface NavbarProps {
  userEmail: string
  userName?: string
}

export function Navbar({ userEmail, userName }: NavbarProps) {
  const pathname = usePathname()

  const links = [
    { href: '/dashboard', label: 'Ausfahrten' },
    { href: '/rides/new', label: '+ Neue Ausfahrt' },
    { href: '/profile', label: 'Profil' },
  ]

  return (
    <header className="bg-primary-950 border-b border-primary-800 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + club name */}
          <Link href="/dashboard" className="flex items-center gap-3 shrink-0">
            <Image
              src="/Buckel-Beisser-Logo.jpeg"
              alt="Buckel Beißer Logo"
              width={36}
              height={36}
              className="rounded-full object-cover ring-2 ring-accent-500/50"
            />
            <div className="hidden sm:block">
              <span className="font-bold text-cream-100 text-base leading-tight block">
                Buckel Beißer
              </span>
              <span className="text-primary-400 text-xs leading-tight">Bucklige Welt · NÖ</span>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-0.5">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                  pathname === href
                    ? 'bg-primary-800 text-cream-100'
                    : 'text-primary-300 hover:text-cream-100 hover:bg-primary-800/60'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* User + sign out */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-sm text-primary-400 hidden md:block truncate max-w-[160px]">
              {userName ?? userEmail}
            </span>
            <form action={signOut}>
              <button
                type="submit"
                className="text-sm text-primary-300 hover:text-accent-400 transition-colors font-medium min-h-[44px] px-2 flex items-center"
              >
                Abmelden
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  )
}
