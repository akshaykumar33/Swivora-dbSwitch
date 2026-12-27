/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#dfece6',
        card: '#f6fbf8',
        'card-border': '#cfe0d7',
        cyber: {
          emerald: '#066046',
          cyan: '#0b5f6e',
          violet: '#5b3fae',
        },
        // Light surface: the scale runs from dark ink (50) to pale (950), and hues are deep enough for AA text.
        slate: { 50: '#0f241c', 100: '#173026', 200: '#22392f', 300: '#33493f', 400: '#465d52', 500: '#52685e', 600: '#5b7167', 700: '#a9c0b5', 800: '#cfe0d7', 900: '#e9f3ee', 950: '#f6fbf8' },
        emerald: { 300: '#066046', 400: '#066046', 500: '#0b7a59' },
        cyan: { 300: '#0b5f6e', 400: '#0b5f6e', 500: '#0f7587' },
        purple: { 300: '#5b3fae', 400: '#5b3fae' },
        amber: { 300: '#7c4a03', 400: '#7c4a03', 500: '#b06a08' },
        orange: { 400: '#9a3d0a' },
        blue: { 400: '#1d4f9c', 500: '#1d4f9c' },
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
