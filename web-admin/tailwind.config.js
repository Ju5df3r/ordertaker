/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 45px -20px rgba(53, 32, 20, 0.35)',
      },
      colors: {
        coffee: {
          50: '#FDF8F6',
          100: '#F2E8E5',
          200: '#EAD1D4',
          300: '#D9B8B3',
          400: '#C9A09C',
          500: '#7A5139',
          600: '#684732',
          700: '#4E382C',
          800: '#322218',
          900: '#1F120D',
        },
        ember: {
          50: '#fff7ed',
          100: '#ffedd5',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
      },
    },
  },
  plugins: [],
}
