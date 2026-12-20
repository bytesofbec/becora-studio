/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ivory: '#F6F0E7',
        cream: '#EDE2D3',
        burnt: '#C76535',
        amber: {
          warm: '#E7A44B',
        },
        terracotta: '#A94D32',
        charcoal: '#24211F',
        espresso: '#332923',
        warmgrey: '#8C8177',
      },
      boxShadow: {
        warm: '0 24px 64px -28px rgba(51, 41, 35, 0.24)',
        'warm-dark': '0 28px 72px -24px rgba(0, 0, 0, 0.65)',
        'glow-amber': '0 0 40px -12px rgba(231, 164, 75, 0.35)',
        'glow-burnt': '0 0 42px -12px rgba(199, 101, 53, 0.38)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
