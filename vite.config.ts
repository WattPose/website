import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site at /website/. Keep SITE_URL in
  // src/config.ts and the paths in index.html in step with this.
  base: '/website/',
  build: {
    outDir: 'dist',
    // Inline assets smaller than 4 KB to reduce HTTP requests.
    assetsInlineLimit: 4096,
  },
})
