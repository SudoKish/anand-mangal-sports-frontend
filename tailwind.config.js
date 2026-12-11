/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E10600',
          redHover: '#C00400',
          neon: '#CCFF00',
          neonDark: '#A6CF00',
          black: '#09090B',
          dark: '#121214',
          card: '#1A1A1E',
          cardHover: '#232328',
          border: '#2A2A30',
          muted: '#8E8E93',
        }
      },
      fontFamily: {
        athletic: ['"Oswald"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'pulse-fast': 'pulse 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
