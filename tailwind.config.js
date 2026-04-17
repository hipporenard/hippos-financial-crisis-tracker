/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      colors: {
        ios: {
          bg: '#000000',
          surface: '#1C1C1E',
          elevated: '#2C2C2E',
          separator: '#38383A',
          label: '#FFFFFF',
          secondary: '#8E8E93',
          accent: '#0A84FF',
        },
      },
    },
  },
  plugins: [],
}
