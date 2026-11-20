/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kiwi: {
          DEFAULT: '#B8FF2C',
          bright: '#CDFF6A',
          dim: 'rgba(184, 255, 44, 0.12)',
          border: 'rgba(184, 255, 44, 0.28)',
          glow: 'rgba(184, 255, 44, 0.4)',
        },
        obsidian: {
          DEFAULT: '#090A0F',
          darker: '#06070a',
          surface: '#0E1017',
          hover: '#151824',
          border: '#1f2433',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'beacon': 'beacon 1.6s ease-in-out infinite alternate',
        'spin-slow': 'spin 12s linear infinite',
        'spin-reverse': 'spin-reverse 7s linear infinite',
        'float': 'float 6s ease-in-out infinite alternate',
        'glow-pulse': 'glow 2s ease-in-out infinite alternate',
        'radar-sweep': 'radar 3s linear infinite',
      },
      keyframes: {
        beacon: {
          '0%': { transform: 'scale(0.85)', opacity: '0.6' },
          '100%': { transform: 'scale(1.25)', opacity: '1' },
        },
        'spin-reverse': {
          'to': { transform: 'rotate(-360deg)' },
        },
        float: {
          '0%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1.5deg)' },
          '100%': { transform: 'translateY(8px) rotate(-1.5deg)' },
        },
        glow: {
          '0%': { transform: 'scale(0.9)', opacity: '0.5' },
          '100%': { transform: 'scale(1.3)', opacity: '0.9' },
        },
        radar: {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        }
      }
    },
  },
  plugins: [],
}
