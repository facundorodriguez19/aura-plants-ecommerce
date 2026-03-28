/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F7F4EF',
        sage: '#6B7F5E',
        dark: '#1C2418',
        moss: '#4A5E3A',
        leaf: '#8FAF72',
        sand: '#E8DFD0',
        terracotta: '#C4704A',
        muted: '#7A7468',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
