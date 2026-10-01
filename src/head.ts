import { ALL_PAGES, APP_STORE_URL, SITE_URL, pageUrl, type Page } from './config'
import { content } from './content'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * The <head> tags of one page: title, description, canonical, language
 * alternates, social previews and, on the home pages, structured data.
 */
export function headFor(page: Page): string {
  const t = content[page.lang]
  const home = page.kind === 'home'
  const title = home ? t.meta.title : t.meta.privacyTitle
  const description = home ? t.meta.description : t.meta.privacyDescription
  const url = pageUrl(page)
  const image = `${SITE_URL}/og-${page.lang}.jpg`

  const alternates = ALL_PAGES.filter((p) => p.kind === page.kind)
    .map((p) => `<link rel="alternate" hreflang="${p.lang}" href="${pageUrl(p)}" />`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${pageUrl({ lang: 'en', kind: page.kind })}" />`)

  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="WattPose" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${t.meta.ogLocale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="apple-itunes-app" content="app-id=6761620219" />`,
  ]

  if (home) {
    const shots = ['02_post_workout', '01_posture_power', '03_collapse_trend', '04_form_card']
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: 'WattPose',
      description: t.meta.description,
      url,
      inLanguage: page.lang,
      applicationCategory: 'SportsApplication',
      operatingSystem: 'iOS, iPadOS',
      installUrl: APP_STORE_URL,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      image: `${SITE_URL}/app-logo.jpeg`,
      screenshot: shots.map((s) => `${SITE_URL}/screenshots/${page.lang}/${s}-800.webp`),
    }
    // Escape "<" so the JSON can never close the script tag.
    tags.push(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`)
  }

  // The English home redirects a German-speaking first visit to /de/,
  // unless the visitor has picked a language before.
  if (home && page.lang === 'en') {
    tags.push(
      `<script>try{if(!localStorage.getItem('wp-lang')&&/^de\\b/i.test(navigator.language||''))location.replace('de/')}catch(e){}</script>`,
    )
  }

  return tags.join('\n    ')
}
