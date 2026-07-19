/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pomegranate: {
          50:  '#FFF0F2',
          100: '#FFE0E6',
          200: '#FFBFCC',
          300: '#FF8FA3',
          400: '#FF5C75',
          500: '#C41E3A',
          600: '#A8163B',
          700: '#8B0000',
          800: '#6B0000',
          900: '#4A0000',
        },
        gold: {
          300: '#FFD700',
          400: '#F0C040',
          500: '#D4A017',
          600: '#B8860B',
          700: '#8B6914',
        },
        blush: {
          50:  '#fefbd3',
          100: '#fef6b0',
          200: '#fce87d',
          300: '#f5d44a',
        },
        mauve: {
          300: '#D4A5C7',
          400: '#C084B0',
          500: '#A0649A',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        pomegranate: '0 4px 24px rgba(196, 30, 58, 0.18)',
        gold: '0 2px 12px rgba(212, 160, 23, 0.25)',
      },
    },
  },
  plugins: [],
}
