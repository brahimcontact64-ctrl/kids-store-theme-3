/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'toy-purple': '#9D4EDD',
        'toy-orange': '#FF8C42',
        'toy-blue': '#4DDDF5',
      },
      fontFamily: {
        'baloo': ['Baloo 2', 'cursive'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
