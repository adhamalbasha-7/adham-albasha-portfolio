/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        portfolio: {
          black: '#080B12',
          navy: '#101B35',
          navyLight: '#162447',
          blue: '#2878D0',
          blueHover: '#2065B3',
          gray: '#E8EDF5',
        },
      },
    },
  },
  plugins: [],
};
