/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0F2942',
          navyDark: '#0A1E33',
          amber: '#A36A00',
          gold: '#E5A01D',
          goldLight: '#FEF6E4',
          cream: '#FFFDF8',
          teal: '#0D6B5D',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 14px 35px -8px rgba(15, 41, 66, 0.12)',
        phone: '0 28px 60px -15px rgba(15, 41, 66, 0.28)',
      },
    },
  },
  plugins: [],
};
