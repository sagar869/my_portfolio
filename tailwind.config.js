/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pitch: '#000000',
        offwhite: '#F5F5F0',
        techgrey: '#737373',
        dimgrey: '#333333',
        hairline: '#1C1C1C',
        hairlineHover: '#383838',
        signal: '#FF3B00',
        livegreen: '#22C55E',
      },
      fontFamily: {
        mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
        display: ['var(--font-inter-tight)', 'Inter Tight', 'Syne', 'sans-serif'],
        syne: ['var(--font-syne)', 'Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
