/** Site-wide constants. Everything that points outside the site lives here. */

/** Public origin + base path, no trailing slash. Must match `base` in vite.config.ts. */
export const SITE_URL = 'https://wattpose.github.io/website'

/** Region-neutral App Store link: Apple redirects to the visitor's storefront. */
export const APP_STORE_URL = 'https://apps.apple.com/app/id6761620219'

export const CONTACT_EMAIL = 'app@michaelfueby.com'

/** Asset base from Vite (`/website/`), so dev, build and prerender agree. */
export const BASE = import.meta.env.BASE_URL

export type Lang = 'de' | 'en'
export type PageKind = 'home' | 'privacy'

export interface Page {
  lang: Lang
  kind: PageKind
}

/** Path of every page below BASE, with a trailing slash ('' is the root). */
export const PAGE_PATHS: Record<Lang, Record<PageKind, string>> = {
  en: { home: '', privacy: 'privacy/' },
  de: { home: 'de/', privacy: 'de/datenschutz/' },
}

export const ALL_PAGES: Page[] = (['en', 'de'] as const).flatMap((lang) =>
  (['home', 'privacy'] as const).map((kind) => ({ lang, kind })),
)

export const pageHref = (p: Page) => `${BASE}${PAGE_PATHS[p.lang][p.kind]}`
export const pageUrl = (p: Page) => `${SITE_URL}/${PAGE_PATHS[p.lang][p.kind]}`

/** The page a URL path belongs to; unknown paths fall back to the English home. */
export function pageFromPath(pathname: string): Page {
  const rel = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname
  const clean = rel.replace(/^\/+/, '').replace(/index\.html$/, '')
  const withSlash = clean === '' || clean.endsWith('/') ? clean : `${clean}/`
  for (const p of ALL_PAGES) {
    if (PAGE_PATHS[p.lang][p.kind] === withSlash) return p
  }
  return { lang: withSlash.startsWith('de/') ? 'de' : 'en', kind: 'home' }
}

export const screenshot = (lang: Lang, file: string) => `${BASE}screenshots/${lang}/${file}`
