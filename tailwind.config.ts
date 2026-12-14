import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF8F2',
        sand: {
          50: '#F8F3EA',
          100: '#F2EADD',
          200: '#E8DCC8',
          300: '#D9C8AC',
          400: '#C2AD8B',
        },
        sage: {
          50: '#F3F6F0',
          100: '#E4EBDD',
          200: '#CBD8C0',
          300: '#A9BD9C',
          400: '#8AA37D',
          500: '#6F8A66',
          600: '#587254',
          700: '#475D44',
          800: '#374A37',
          900: '#27352A',
        },
        ink: '#27352A',
        muted: '#5C675E',
      },
      fontFamily: {
        display: ['Newsreader', 'Georgia', 'Times New Roman', 'serif'],
        sans: [
          'Hanken Grotesk',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 24px 60px -28px rgba(39, 53, 42, 0.28)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        archIn: {
          '0%': { clipPath: 'inset(100% 0 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'arch-in': 'archIn 1.3s cubic-bezier(0.65, 0, 0.25, 1) both',
        'fade-in': 'fadeIn 0.4s ease-out both',
      },
    },
  },
  plugins: [],
} satisfies Config;
