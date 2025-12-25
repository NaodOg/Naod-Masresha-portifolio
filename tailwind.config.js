/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f0d11', // Midnight Mauve
        secondary: '#f5f3f7', // Soft Lilac White
        accent: '#c4b5fd', // Mauve
        'accent-hover': '#a78bfa', // Deeper Mauve
        dark: '#16141a',
        'dark-lighter': '#221f27',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

