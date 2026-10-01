import { BASE, pageHref, type Page } from '../config'
import { content } from '../content'
import { AppStoreButton, Container } from './ui'

/** Remembers an explicit language choice, so the root page stops redirecting. */
function rememberLang(lang: string) {
  try {
    localStorage.setItem('wp-lang', lang)
  } catch {
    // Private mode or blocked storage: the switch still works, it just isn't remembered.
  }
}

export default function Header({ page }: { page: Page }) {
  const t = content[page.lang]
  const other = { ...page, lang: page.lang === 'de' ? 'en' : 'de' } as Page
  const home = pageHref({ lang: page.lang, kind: 'home' })
  // On sub-pages the section links point back to the home page.
  const anchor = (id: string) => (page.kind === 'home' ? `#${id}` : `${home}#${id}`)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl backdrop-saturate-150">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-raised focus:px-3 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <Container className="flex h-16 items-center gap-6">
        <a href={home} className="flex items-center gap-2.5" aria-label={`WattPose – ${t.nav.home}`}>
          <img
            src={`${BASE}app-logo.jpeg`}
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-[9px] object-cover"
          />
          <span className="text-[1.0625rem] font-bold tracking-tight">WattPose</span>
        </a>

        <nav aria-label="Sections" className="ml-4 hidden lg:block">
          <ul className="flex items-center gap-7 text-sm font-medium text-ink-3">
            {(
              [
                [t.nav.measure, 'measure'],
                [t.nav.live, 'live'],
                [t.nav.features, 'features'],
                [t.nav.report, 'report'],
                [t.nav.faq, 'faq'],
              ] as const
            ).map(([label, id]) => (
              <li key={id}>
                <a href={anchor(id)} className="transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <a
            href={pageHref(other)}
            hrefLang={other.lang}
            lang={other.lang}
            aria-label={t.nav.switchLabel}
            onClick={() => rememberLang(other.lang)}
            className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-3 transition-colors hover:text-ink"
          >
            {t.nav.switchTo}
          </a>
          <AppStoreButton label={t.nav.download} aria={t.appStore.aria} size="sm" />
        </div>
      </Container>
    </header>
  )
}
