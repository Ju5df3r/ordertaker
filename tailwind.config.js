/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#FDF8F6',
          100: '#F2E8E5',
          200: '#EAD1D4',
          300: '#D9B8B3',
          400: '#C9A09C',
          500: '#6F4E37',
          600: '#5C402E',
          700: '#4A3225',
          800: '#3D261E',
          900: '#2C1810',
        },
      },
    },
  },
  plugins: [],
}
