/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAFAFA',
        secondary: '#FFFFFF',
        primary: '#111111',
      },
      fontFamily: {
        heading: ['General Sans', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
      letterSpacing: {
        'tighter-max': '-0.05em',
        'heading': '-0.04em',
        'label': '0.15em',
      },
      lineHeight: {
        'relaxed-body': '1.7',
        'tight-heading': '0.95',
      },
    },
  },
  plugins: [],
}
