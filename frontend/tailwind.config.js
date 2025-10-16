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
          50:  '#071022',
          100: '#0b1630',
          200: '#16263f',
          300: '#d4e6ff',
          400: '#2f537a',
          500: '#3b6e9b',
          600: '#8cc8ff',
          700: '#6fb7fc',
          800: '#7fb2ff',
          900: '#cfe8ff',
        }
      }
    },
  },
  plugins: [],
}
