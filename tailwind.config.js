/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html","./archive/*.html","./roadmaps/*.html","./tracker/*.html","./docs/*.html","./jobs/*.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'monospace'],
        pixel: ['GeistPixel', 'Geist', 'sans-serif']
      },
      colors: {
        desk: {
          bg: '#12151A',
          bar: '#161A21',
          pulse: '#151920',
          card: '#1A1F27',
          hover: '#202630',
          border: '#262C36',
          borderStrong: '#38414F',
          text: '#F1F5F9',
          muted: '#94A3B8',
          dim: '#8E9DB2',
          teal: '#14B8A6',
          tealHover: '#0D9488',
          amber: '#E59922',
          red: '#EF4444'
        }
      }
    }
  },
  plugins: [require('@tailwindcss/typography')],
}
