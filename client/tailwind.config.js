/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173D27',
          deep: '#0F2A1A',
          light: '#245438',
        },
        sage: {
          DEFAULT: '#A8B99A',
          light: '#CFD9C6',
          muted: '#7E9171',
        },
        cream: {
          DEFAULT: '#F7F2E6',
          dark: '#ECE4D2',
        },
        ivory: '#FFFDF5',
        gold: {
          DEFAULT: '#C6A56A',
          light: '#DFC79A',
          dark: '#9E7E46',
        },
        bark: '#243328',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -20px rgba(23, 61, 39, 0.12)',
        terrarium: '0 38px 75px -24px rgba(23, 61, 39, 0.24)',
        glass: '0 8px 32px rgba(23, 61, 39, 0.08)',
      },
      borderRadius: {
        organic: '42% 58% 49% 51% / 44% 46% 54% 56%',
      },
    },
  },
  plugins: [],
};
