// Turns the client build into static pages: one HTML file per page and
// language, with the app's markup and head tags already in place, plus the
// sitemap. Runs after `vite build` and `vite build --ssr` (see package.json).

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const SITE_URL = 'https://wattpose.github.io/website'

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
for (const marker of ['<!--head-->', '<!--app-->', '<html lang="en">']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`)
}

const { render, ALL_PAGES, PAGE_PATHS } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)

for (const page of ALL_PAGES) {
  const { html, head } = render(page)
  const out = template
    .replace('<html lang="en">', `<html lang="${page.lang}">`)
    .replace('<!--head-->', head)
    .replace('<!--app-->', html)
  const file = path.join(dist, PAGE_PATHS[page.lang][page.kind], 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, out)
  console.log(`prerendered ${path.relative(dist, file)}`)
}

// Sitemap: every page with its language alternates.
const today = new Date().toISOString().slice(0, 10)
const urls = ALL_PAGES.map((page) => {
  const loc = `${SITE_URL}/${PAGE_PATHS[page.lang][page.kind]}`
  const alts = ALL_PAGES.filter((p) => p.kind === page.kind)
    .map((p) => `    <xhtml:link rel="alternate" hreflang="${p.lang}" href="${SITE_URL}/${PAGE_PATHS[p.lang][p.kind]}"/>`)
    .join('\n')
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${page.kind === 'home' ? '1.0' : '0.3'}</priority>
${alts}
  </url>`
}).join('\n')

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
)

fs.rmSync(ssrDir, { recursive: true, force: true })
