/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lic: {
          navy: '#0B2559',
          blue: '#004B93',
          sky: '#EBF3FB',
          gold: '#F5B800',
          goldDark: '#C99200',
          goldLight: '#FFF6D6',
          ink: '#0F1D33',
          slate: '#475569',
          mist: '#F4F7FB',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(11, 37, 89, 0.06), 0 1px 4px -1px rgba(11, 37, 89, 0.04)',
        cardHover: '0 14px 36px -6px rgba(11, 37, 89, 0.14), 0 4px 12px -2px rgba(11, 37, 89, 0.06)',
        gold: '0 8px 24px -4px rgba(245, 184, 0, 0.4)',
      },
    },
  },
  plugins: [],
};
