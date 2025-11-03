/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        arabic: ['Tajawal', 'Cairo', 'IBM Plex Arabic', 'Arial', 'sans-serif'],
      },
      colors: {
        dark: {
          bg: '#202124',
          surface: '#202124',
          border: '#3c4043',
          text: '#e5e5e5',
          muted: '#a0a0a0',
        },
        light: {
          bg: '#ffffff',
          surface: '#f5f5f5',
          border: '#e0e0e0',
          text: '#1a1a1a',
          muted: '#666666',
        },
        brand: {
          primary: '#202124',
        },
      },
    },
  },
  plugins: [],
}

