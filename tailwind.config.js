/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aether: {
          bg: '#060E0B',
          'surface-0': '#0A1A14',
          'surface-1': '#0E221A',
          'surface-2': '#122B22',
          primary: '#2ECC9B',
          'primary-dim': '#1E8E6E',
          coral: '#E8846B',
          gold: '#D4A96A',
          'text-1': '#F0EDE6',
          'text-2': '#8A857D',
          'text-3': '#5A554F',
        },
        forest: {
          950: '#060E0B',
          900: '#0A1A14',
          850: '#0E221A',
          800: '#122B22',
          700: '#1A3D30',
        },
      },
      fontFamily: {
        display: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'Geist', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', '"SF Mono"', 'Menlo', 'monospace'],
        /* backward compat */
        serif: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'Geist', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '20px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0,0,0,0.45)',
        'glass-hover': '0 16px 48px rgba(0,0,0,0.55), 0 0 24px rgba(46,204,155,0.12)',
        'emerald-glow': '0 0 40px rgba(46,204,155,0.2)',
      },
    },
  },
  plugins: [],
}
