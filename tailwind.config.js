/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"DotGothic16"', 'monospace'],
        'pixel-en': ['"Press Start 2P"', '"Silkscreen"', 'monospace'],
      },
      colors: {
        // Zen Mode - bright & calm blue (matching screenshot 1)
        zen: {
          bg: '#2a3c64',
          surface: '#324878',
          sidebar: '#1e2e52',
          accent: '#5cc8ff',
          highlight: '#88ddff',
          text: '#e8f4ff',
          muted: '#7088aa',
          border: '#3a5080',
        },
        // Trouble Mode - vivid red alert (matching screenshot 3)
        trouble: {
          bg: '#2a0808',
          surface: '#3a1010',
          sidebar: '#1e0404',
          accent: '#ff4444',
          highlight: '#ff7755',
          text: '#ffe0e0',
          muted: '#884444',
          border: '#5a1818',
        },
        // Celebration - bright green/gold (matching screenshot 4)
        celebration: {
          bg: '#1a3830',
          surface: '#225040',
          sidebar: '#0e2820',
          accent: '#55ffbb',
          highlight: '#77ffdd',
          text: '#ccffe8',
          muted: '#448866',
          border: '#2a5a48',
          gold: '#ffcc22',
        },
      },
      animation: {
        'glitch': 'glitch 0.15s infinite',
        'shake': 'shake 0.5s ease-in-out infinite',
        'pulse-red': 'pulse-red 1s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
        'pulse-red': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      boxShadow: {
        'pixel': '2px 2px 0px 0px rgba(0,0,0,0.8)',
        'pixel-sm': '1px 1px 0px 0px rgba(0,0,0,0.8)',
        'pixel-inset': 'inset 2px 2px 0px 0px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
}
