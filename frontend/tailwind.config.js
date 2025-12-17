/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0A2647',
        secondary: '#144272',
        accent: '#F94C66'
      }
    }
  },
  plugins: []
};

