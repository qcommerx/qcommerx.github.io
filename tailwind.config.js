/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary:   '#333309',
          'primary-dark': '#27270a',
          secondary: '#F7B600',
          'secondary-dark': '#d9a200',
          dark:      '#333333',
        },
        bg: {
          base:    '#222222',
          surface: '#2A2A2A',
        },
      },
      fontFamily: {
        sans: ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
