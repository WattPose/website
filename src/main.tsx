import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Self-hosted fonts: no request to Google or any other third party.
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/latin-500.css'
import './index.css'
import App from './App'
import { pageFromPath } from './config'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App page={pageFromPath(window.location.pathname)} />
  </StrictMode>
)

// Built pages arrive prerendered and only need hydrating; the dev server
// serves the empty template, so it renders from scratch.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
