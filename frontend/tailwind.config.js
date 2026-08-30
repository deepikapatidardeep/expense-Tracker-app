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
          50: '#f0f9ff',
          100: '#a2d5f7',
          500: '#e90eab',
          600: '#0284c7',
          700: '#7fa103',
        }
      }
    },
  },
  plugins: [],
}
