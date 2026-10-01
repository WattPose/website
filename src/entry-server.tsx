import { renderToString } from 'react-dom/server'
import App from './App'
import { ALL_PAGES, PAGE_PATHS, type Page } from './config'
import { headFor } from './head'

export { ALL_PAGES, PAGE_PATHS }

/** Prerenders one page: the app's HTML and its head tags. */
export function render(page: Page) {
  return { html: renderToString(<App page={page} />), head: headFor(page) }
}
