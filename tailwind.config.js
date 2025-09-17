/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7e7',
          100: '#fdecc4',
          200: '#fad685',
          300: '#f7c146',
          400: '#f0a31a',
          500: '#e7b713',
          600: '#c3922e',
          700: '#9d6f1f',
          800: '#7d5518',
          900: '#664617',
        },
        gold: {
          primary: '#c3922e',
          highlight: '#e7b713',
        },
        background: {
          primary: '#FDFDFD',
          secondary: '#FFFFFF',
        },
        text: {
          primary: '#1a1a1a',
          secondary: '#4a4a4a',
          muted: '#6b6b6b',
        }
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c3922e 0%, #e7b713 100%)',
        'gold-gradient-reverse': 'linear-gradient(135deg, #e7b713 0%, #c3922e 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
};