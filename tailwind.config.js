/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Forest green — outer ring of the Buckel Beißer logo
        primary: {
          50:  '#f1f8ee',
          100: '#e0f1da',
          200: '#c2e3b6',
          300: '#96ce86',
          400: '#67b455',
          500: '#4a9638',
          600: '#3d7a2c',
          700: '#336225',
          800: '#2c4f21',
          900: '#24421c',
          950: '#0e230a',
        },
        // Terracotta / rust — the winding road in the logo
        accent: {
          50:  '#fdf4ee',
          100: '#fce5d2',
          200: '#f8c9a5',
          300: '#f4a46e',
          400: '#ef7c40',
          500: '#ea5e1e',
          600: '#d44515',
          700: '#b03414',
          800: '#8c2b16',
          900: '#722615',
          950: '#3e0f07',
        },
        // Warm cream — the inner circle of the logo
        cream: {
          50:  '#fdfaf3',
          100: '#fbf4e3',
          200: '#f6e9c8',
          300: '#f0d9a0',
          400: '#e7c371',
          500: '#dfaf4c',
          600: '#cf9530',
          700: '#ac7626',
          800: '#8a5e24',
          900: '#714e21',
          950: '#3d280e',
        },
        // Dark navy used for the club name text ring
        club: {
          dark: '#1a2211',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
