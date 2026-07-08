/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#1a1a1a',
          yellow: '#f5c842',
          red: '#c41e3a',
        }
      }
    },
  },
  plugins: [],
}
