/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#f4f2f6',
        card: '#fdfcfe',
        'card-border': '#ddd6e2',
        cyber: {
          emerald: '#a3134c',
          cyan: '#a3134c',
          violet: '#a3134c',
        },
        // Light surface: the scale runs from dark plum ink (50) to pale (950), and hues are deep enough for AA text.
        slate: { 50: '#26121d', 100: '#33202a', 200: '#402b36', 300: '#4d3843', 400: '#5a4650', 500: '#66525c', 600: '#705c66', 700: '#b9adb6', 800: '#ddd6e2', 900: '#ece8ef', 950: '#fdfcfe' },
        emerald: { 300: '#a3134c', 400: '#a3134c', 500: '#a3134c' },
        cyan: { 300: '#a3134c', 400: '#a3134c', 500: '#a3134c' },
        purple: { 300: '#a3134c', 400: '#a3134c' },
        amber: { 300: '#a3134c', 400: '#a3134c', 500: '#a3134c' },
        orange: { 400: '#9a3d0a' },
        blue: { 400: '#a3134c', 500: '#a3134c' },
        rose: { 400: '#a81d45', 500: '#c02a55' },
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
