import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        studio: '#FAFAF7',
        encre: { DEFAULT: '#14120F', profond: '#0A0908', card: '#1A1512' },
        pinceau: { DEFAULT: '#C4903E', sombre: '#1E160A' },
        taupe: { DEFAULT: '#C8907A', clair: '#F7EDE9' },
        ardoise: '#5C5552',
      },
      fontFamily: {
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-syne)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-crimson)', 'Georgia', 'serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'paint-spread': {
          '0%': { opacity: '0', transform: 'scale(0.15) translateY(-50px) rotate(-10deg)' },
          '55%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0) rotate(0deg)' },
        },
        'blob-float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(5deg)' },
        },
        'brush-in': {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both',
        'paint-spread': 'paint-spread 1.6s cubic-bezier(0.34,1.1,0.4,1) both',
        'blob-float': 'blob-float 18s ease-in-out infinite',
        'blob-float-slow': 'blob-float 26s ease-in-out infinite',
        'brush-in': 'brush-in 0.7s cubic-bezier(0.7,0,0.3,1) both',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
