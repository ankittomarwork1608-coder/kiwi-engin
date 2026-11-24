/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium Black & Orange Palette
        main: '#080808',
        secondary: '#101010',
        card: '#171717',
        elevated: '#202020',
        'border-ui': '#292929',
        orange: {
          DEFAULT: '#FF7900',
          hover: '#E66B00',
          secondary: '#FF9F43',
          dim: 'rgba(255, 121, 0, 0.12)',
          border: 'rgba(255, 121, 0, 0.3)',
        },
        kiwi: {
          DEFAULT: '#FF7900',
          bright: '#FF9F43',
          hover: '#E66B00',
          dim: 'rgba(255, 121, 0, 0.12)',
          border: '#292929',
          glow: 'rgba(255, 121, 0, 0.25)',
        },
        obsidian: {
          DEFAULT: '#080808',
          darker: '#050505',
          surface: '#171717',
          hover: '#202020',
          border: '#292929',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#B0B0B0',
          muted: '#858585',
        },
        status: {
          success: '#22C55E',
          error: '#EF4444',
          warning: '#F59E0B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
