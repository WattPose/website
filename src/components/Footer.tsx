import { APP_STORE_URL, BASE, CONTACT_EMAIL, pageHref, type Lang } from '../config'
import { content } from '../content'
import { Container } from './ui'

export default function Footer({ lang }: { lang: Lang }) {
  const t = content[lang].footer
  const links: [string, string][] = [
    [t.appStore, APP_STORE_URL],
    [t.contact, `mailto:${CONTACT_EMAIL}`],
    [t.bug, `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.bugSubject)}`],
    [t.privacy, pageHref({ lang, kind: 'privacy' })],
  ]

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img src={`${BASE}app-logo.jpeg`} alt="" width={28} height={28} loading="lazy" className="h-7 w-7 rounded-lg" />
          <div>
            <p className="text-sm font-bold">WattPose</p>
            <p className="text-sm text-ink-3">{t.tagline}</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-3">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-ink-3">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> WattPose
        </p>
      </Container>
    </footer>
  )
}
