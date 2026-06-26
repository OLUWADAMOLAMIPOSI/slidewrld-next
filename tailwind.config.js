/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        ground: '#0A0A0A',
        groundDeep: '#000000',
        panel: '#141414',
        panelLight: '#202020',
        heat: '#FFFFFF',
        heatDim: '#D6D6D6',
        dust: '#9C9C9C',
        bone: '#F2F0EC',
        boneDim: '#A3A3A3',
        stone: '#666666',
        line: '#222222',
        lineLight: '#2E2E2E',
        danger: '#E0463C',
        success: '#4F9D6E',
        ink: '#0A0A0A'
      },
      fontFamily: {
        display: ['var(--font-anton)', 'sans-serif'],
        body: ['var(--font-space-grotesk)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace']
      },
      keyframes: {
        'marquee-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        'hero-rise': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        'scroll-drip': {
          '0%': { top: '-100%' },
          '60%': { top: '100%' },
          '100%': { top: '100%' }
        }
      },
      animation: {
        'marquee-scroll': 'marquee-scroll 26s linear infinite',
        'hero-rise': 'hero-rise 0.8s ease forwards',
        'scroll-drip': 'scroll-drip 1.8s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
