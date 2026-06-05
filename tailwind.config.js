/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core FoodZero palette sampled from the Figma design
        forest: {
          DEFAULT: '#233100', // deep olive green (hero / footer)
          900: '#1b2700',
          800: '#233100',
          700: '#2c3e00',
        },
        olive: {
          DEFAULT: '#5E6600', // accent / buttons / tags
          600: '#5E6600',
          500: '#6f7900',
          400: '#869100',
        },
        sage: {
          DEFAULT: '#ECEFE4', // light section background
          dark: '#dfe4d2',
        },
        ink: '#1b1b16',
        ash: '#6b6b63',
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', '"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Jost Variable"', 'Jost', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      maxWidth: {
        container: '1280px',
      },
      aspectRatio: {
        card: '4 / 5',
        tall: '3 / 4',
        photo: '4 / 3',
        wide: '16 / 10',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scroll-line': {
          '0%': { transform: 'scaleY(0)' },
          '50%': { transform: 'scaleY(1)' },
          '100%': { transform: 'scaleY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease forwards',
        'scroll-line': 'scroll-line 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
