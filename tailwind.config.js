/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#090B10',
        charcoal: '#111622',
        carddark: '#141B29',
        cyanaccent: '#38BDF8',
        blueaccent: '#3B82F6',
      },
    },
  },
  plugins: [],
};
