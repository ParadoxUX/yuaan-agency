/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          violet: '#7C3AED',
          deep: '#6D28D9',
          plum: '#4C1D95',
          lilac: '#E9D5FF',
          lavender: '#F3E8FF',
          pink: '#FCE7F3',
          bg: '#FBF8FF',
          ink: '#211638',
          muted: '#6F6A80',
        },
      },
      maxWidth: {
        container: '1220px',
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(124, 58, 237, 0.12)',
        card: '0 10px 30px -10px rgba(33, 22, 56, 0.06)',
        glow: '0 0 40px rgba(124, 58, 237, 0.22)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
