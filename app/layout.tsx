import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Buckel Beißer – Vereins-App',
  description: 'Die App des Radsportvereins Buckel Beißer, Bucklige Welt NÖ. Ausfahrten planen, Strecken vorschlagen, Termine abstimmen.',
  icons: {
    icon: '/favicon.svg',
    apple: '/Buckel-Beisser-Logo.jpeg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>{children}</body>
    </html>
  )
}
