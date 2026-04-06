/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ebf8ff',
          100: '#d1eeff',
          200: '#a6deff',
          300: '#7acfff',
          400: '#47bbf5',
          500: '#1597d8',
          600: '#0f78af',
          700: '#0f608b',
          800: '#124f72',
          900: '#144360'
        }
      },
      boxShadow: {
        soft: '0 14px 35px rgba(15, 78, 107, 0.12)'
      }
    },
  },
  plugins: [],
};
