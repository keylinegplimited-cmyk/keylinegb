/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        keyline: {
          orange: '#F56900',
          'orange-bright': '#F76913',
          'orange-hover': '#DD5C00',
          'orange-50': '#FFF8F2',
          'orange-100': '#FFEDDF',
          cream: '#FAF7F2',
          paper: '#F7F7F5',
          sand: '#F4EFE6',
          ivory: '#EFE9DD',
          border: '#E8E1D3',
          borderDark: '#2C3444',
          navy: '#001773',
          'navy-deep': '#0A174E',
          midnight: '#0D1424',
          ink: '#121C32',
          darkSurface: '#141D30',
          charcoal: '#1A1E24',
          textMuted: '#646D7A',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'Arial', 'sans-serif'],
        display: ['Manrope', 'DM Sans', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'framer': '0 20px 40px -15px rgba(18, 28, 50, 0.06), 0 0 0 1px rgba(18, 28, 50, 0.04)',
        'framer-hover': '0 30px 60px -12px rgba(245, 105, 0, 0.14), 0 0 0 1px rgba(245, 105, 0, 0.24)',
        'framer-dark': '0 24px 48px -15px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08)',
      },
    },
  },
  plugins: [],
};
