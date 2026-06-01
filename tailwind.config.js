/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0D1B2A',
        cyan: '#00B4D8',
        red: '#E63946',
        'off-white': '#F0F4F8',
        gold: '#C9A84C',
      },
      fontFamily: {
        amiri: ['var(--font-amiri)', 'serif'],
        nunito: ['var(--font-nunito)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
