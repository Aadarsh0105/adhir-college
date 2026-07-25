/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#111827',
        muted: '#64748B',
        line: '#E5E7EB',
        surface: '#F8FAFC',
        brand: {
          DEFAULT: '#6D28D9',
          soft: '#8B5CF6',
        },
        ocean: '#2563EB',
        sky: '#0EA5E9',
        gold: '#F59E0B',
        grass: '#10B981',
        night: '#0F172A',
      },
      borderRadius: {
        xl: '20px',
        '2xl': '24px',
        '3xl': '32px',
      },
      boxShadow: {
        soft: '0 4px 24px -8px rgba(17, 24, 39, 0.10)',
        lift: '0 24px 60px -18px rgba(17, 24, 39, 0.22)',
        glass: '0 8px 32px -8px rgba(15, 23, 42, 0.18)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-24px) rotate(6deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
