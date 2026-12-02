/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        segpro: {
          navy: '#071A35',
          blue: '#0755A6',
          electric: '#1677D2',
          white: '#FFFFFF',
          metallic: '#AEB7C2',
          graphite: '#171B22',
        },
      },
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'tactical-grid':
          'linear-gradient(to right, rgba(22, 119, 210, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 119, 210, 0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        'tactical-grid': '48px 48px',
      },
    },
  },
  plugins: [],
};
