/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#6D8BFF',
        accent: '#9AE6B4',
        danger: '#F87171',
        surface: '#0F172A',
      },
      boxShadow: {
        glass: '0 16px 60px rgba(15, 23, 42, 0.35)',
      },
      borderRadius: {
        glass: '22px',
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #0B1021 0%, #111827 40%, #0A1B2E 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
      },
    },
  },
  plugins: [],
};
