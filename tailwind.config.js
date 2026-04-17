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
          bg:        '#FFF5F8',
          surface:   '#FFFFFF',
          elevated:  '#FEE8F0',
          separator: '#FACCDA',
          label:     '#1A0A10',
          secondary: '#B5788A',
          accent:    '#E63678',
        },
      },
    },
  },
  plugins: [],
}
