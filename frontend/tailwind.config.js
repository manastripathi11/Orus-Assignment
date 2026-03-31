/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        softRed: '#f16d5d',
        muted: '#6b7280',
        borderSoft: '#e5e7eb',
      },
      boxShadow: {
        subtle: '0 10px 30px rgba(17, 17, 17, 0.04)',
      },
    },
  },
  plugins: [],
};
