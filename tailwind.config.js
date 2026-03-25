/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: {
          50: '#fdf3f8',
          100: '#fce5f2',
          200: '#f7bedf',
          300: '#f091c6',
          400: '#e1529e',
          500: '#a32a68',
          600: '#8c1f56',
          700: '#701547',
          800: '#5c123a',
          900: '#4a0e2e',
        },
        ivory: {
          50: '#ffFdfa',
          100: '#fdfbf7',
          200: '#f4f1e1',
          300: '#eae3c6',
        },
        rose: {
          50: '#fcf6f6',
          100: '#f7ebeb',
          200: '#e6c3c3',
          300: '#d9a0a0',
          500: '#bc7c7c',
          600: '#a66464',
          700: '#8c4e4e',
          800: '#734141',
          900: '#5e3838',
        },
        charcoal: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#2d2d2d',
          900: '#1a1a1a',
        },
        gold: {
          50: '#fffbea',
          100: '#fff3c4',
          200: '#ffe585',
          300: '#ffd143',
          400: '#e8c558',
          500: '#d4af37',
          600: '#aa8c2c',
          700: '#8c6d1d',
          800: '#73571d',
          900: '#624a1e',
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
