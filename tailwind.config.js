/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#030504',
        surface: '#070B08',
        panel: '#080D0A',
        bone: '#E6E6DC',
        ash: '#858B83',
        muted: '#525B53',
        signal: '#5D9B76',
        amber: '#B89A5C',
        critical: '#A64A4A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter Tight"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"JetBrains Mono"', 'monospace'],
      },
      borderColor: {
        grid: 'rgba(100, 150, 115, 0.16)',
        'grid-strong': 'rgba(100, 150, 115, 0.34)',
      },
    },
  },
  plugins: [],
};
