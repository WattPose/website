# WattPose Website

Landing page for the WattPose app: React + Vite + Tailwind, prerendered to
static HTML and deployed to GitHub Pages at
<https://wattpose.github.io/website/>.

| Page            | English            | German                |
|-----------------|--------------------|-----------------------|
| Home            | `/website/`        | `/website/de/`        |
| Privacy policy  | `/website/privacy/`| `/website/de/datenschutz/` |

A first visit to the English home from a German-language browser is sent to
`/de/` once; choosing a language with the switch in the header is remembered.

---

## Development

```bash
npm install
npm run dev       # http://localhost:5173/website/
npm run build     # type-check, build, prerender every page into dist/
npm run preview   # serve dist/ at http://localhost:4173/website/
```

`npm run build` runs the client build, an SSR build of
`src/entry-server.tsx`, and `scripts/prerender.mjs`, which writes one
`index.html` per page and language (with its own title, description,
canonical URL, `hreflang` alternates, social preview and structured data)
plus `sitemap.xml`. The browser then hydrates the prerendered markup.

## Where things live

| What                         | File |
|------------------------------|------|
| All copy, DE and EN          | `src/content.ts` |
| Privacy policy, DE and EN    | `src/privacyContent.ts` |
| App Store link, contact, URL | `src/config.ts` |
| `<head>` tags per page       | `src/head.ts` |
| Brand colours, type scale    | `tailwind.config.js` |

Fonts (Inter, JetBrains Mono) are bundled from `@fontsource`, so the site
makes no requests to Google or any other third party.

## Screenshots and images

Everything under `public/screenshots/` and the social previews
`public/og-de.jpg` / `public/og-en.jpg` are generated from the app itself —
real screens rendered from the app's demo data, never edited by hand. In the
app repository (`Watt-Pose/src`):

```bash
flutter test tool/store_screenshots/render_store_screens_test.dart
python3 tool/store_screenshots/export_web.py ../../wattpose-web/public/screenshots
```

That writes, per language: the six app screens as WebP in 400 and 800 px
widths, four elements cut from the live view (`hud_*.webp`), page 1 of the
bike-fit PDF report (`report.webp`) and the 1200×630 social preview.

## Deploying

Pushing to `main` builds and deploys to GitHub Pages
(`.github/workflows/deploy.yml`).
