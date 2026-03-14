/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          yellow: '#FFD700',
          yellowHover: '#FBBF24',
          dark: '#09090B', // Darker, more premium background
          surface: '#111318', // Card background
          surfaceHover: '#1A1D24',
          border: '#27272A'
        },
        rarity: {
          ancient: '#00E5FF',
          godly: '#FF3366',
          legendary: '#B533FF',
          unique: '#FFD700'
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': 'linear-gradient(to right, #ffffff03 1px, transparent 1px), linear-gradient(to bottom, #ffffff03 1px, transparent 1px)',
      },
    }
  },
  plugins: [],
};
