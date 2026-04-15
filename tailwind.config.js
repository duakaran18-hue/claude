/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cream backgrounds — from brightest to dusty
        cream: {
          50: '#FBFAF6',
          100: '#F6F1E8',  // primary page bg
          200: '#EFE8D9',
          300: '#E4D9C1',
          400: '#D6C6A3',
          DEFAULT: '#F6F1E8',
        },
        // Premium brown — body text & dark accents
        bronze: {
          50: '#F4ECE0',
          100: '#E5D4B8',
          200: '#C9A97B',
          300: '#A98250',
          400: '#8B6434',
          500: '#6E4C25',
          600: '#573A1C',
          700: '#422B14',
          800: '#2E1E0E',
          900: '#1D1208',
          DEFAULT: '#6E4C25',
        },
        // Gold highlights
        gold: {
          100: '#F6E7B8',
          200: '#EBD184',
          300: '#DFB958',
          400: '#D4A843',
          500: '#BC8D2C',
          600: '#9B7220',
          700: '#7A5818',
          DEFAULT: '#BC8D2C',
        },
        // Soft ink (body text) — warmer than pure navy
        ink: {
          DEFAULT: '#2E1E0E',
          soft: '#422B14',
          muted: '#7A5B3A',
          faint: '#A58A66',
        },
        // Deep chocolate for rare high-contrast moments (e.g. Slide 1 numerals)
        cocoa: {
          DEFAULT: '#2A1A0B',
          500: '#3C2611',
          700: '#26170A',
        },
        // Functional accents (subdued)
        clay: {
          400: '#C87A52',
          500: '#A35C36',
          600: '#803F1F',
          DEFAULT: '#A35C36',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 6px 24px -12px rgba(46, 30, 14, 0.18)',
        lifted: '0 18px 40px -20px rgba(46, 30, 14, 0.35)',
        glow: '0 0 60px -15px rgba(212, 168, 67, 0.55)',
        insetgold: 'inset 0 0 0 1px rgba(188, 141, 44, 0.35)',
      },
      keyframes: {
        'thread-draw': {
          '0%': { strokeDashoffset: '2000' },
          '100%': { strokeDashoffset: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        count: {
          '0%': { opacity: '0', transform: 'translateY(20px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'thread-draw': 'thread-draw 2.2s ease-out forwards',
        shimmer: 'shimmer 3.2s linear infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
        float: 'float 5s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease-out both',
        count: 'count 1s ease-out both',
      },
    },
  },
  plugins: [],
};
