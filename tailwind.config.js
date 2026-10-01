/** @type {import('tailwindcss').Config} */

// WattPose brand, as in the app (lib/core/theme/app_theme.dart and CLAUDE.md):
// strict dark mode; indigo = structure, mint = good, coral = alert,
// neon pink = call to action. One dark theme on purpose: the site is the
// app's storefront and looks like the app.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0F19',
        surface: '#111827',
        raised: '#1F2937',
        line: 'rgba(255,255,255,0.09)',
        ink: {
          DEFAULT: '#FFFFFF',
          2: '#CBD5E1', // slate 300 — 12.5:1 on bg
          3: '#94A3B8', // slate 400 — 7.4:1 on bg
        },
        indigo: { DEFAULT: '#6366F1', soft: '#A5B4FC' },
        mint: '#10B981',
        coral: '#F43F5E',
        pink: { DEFAULT: '#FF4081', deep: '#E8336F' },
        cyan: '#00C6FF',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        // One scale for the whole page.
        eyebrow: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.12em' }],
        display: ['clamp(2.75rem, 6.2vw, 4.75rem)', { lineHeight: '1', letterSpacing: '-0.04em' }],
        h2: ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        h3: ['clamp(1.5rem, 2.6vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        lead: ['1.1875rem', { lineHeight: '1.65' }],
      },
      maxWidth: {
        page: '72rem',
        prose: '36rem',
      },
    },
  },
  plugins: [],
}
