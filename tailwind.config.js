/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        'surface-white':  '#FFFFFF',
        'surface-light':  '#F7F7F7',
        'surface-muted':  '#E8E8E8',
        'surface-warm':   '#FFFAF2',
        'surface-dark':   '#242424',
        'surface-black':  '#000000',
        // Brand / Accent
        'green-primary':  '#20A45A',
        'green-light':    '#E9F6EF',
        'orange-accent':  '#D9881E',
        'orange-bright':  '#F79F2D',
        // Text
        'text-primary':   '#000000',
        'text-secondary': '#636363',
        'text-warm-dark': '#3D280D',
        'text-white':     '#FFFFFF',
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        mono:    ['Geist Mono', 'monospace'],
      },
      borderRadius: {
        'hero': '24px',
        'card': '16px',
        'pill': '50px',
      },
      animation: {
        'scroll-left': 'scrollLeft 30s linear infinite',
      },
      keyframes: {
        scrollLeft: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
