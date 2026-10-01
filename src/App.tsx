import type { Page } from './config'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import PrivacyPage from './pages/PrivacyPage'

/** One component tree for every page; the prerender and the browser agree on `page`. */
export default function App({ page }: { page: Page }) {
  return (
    <>
      <Header page={page} />
      <main id="main">
        {page.kind === 'home' ? <HomePage lang={page.lang} /> : <PrivacyPage lang={page.lang} />}
      </main>
      <Footer lang={page.lang} />
    </>
  )
}
