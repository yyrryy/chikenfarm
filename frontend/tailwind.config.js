/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        farm: {
          green: '#2f6f4e',
          leaf: '#74a57f',
          clay: '#b85c38',
          amber: '#f2b544',
          ink: '#17211b',
        },
      },
    },
  },
  plugins: [],
};
