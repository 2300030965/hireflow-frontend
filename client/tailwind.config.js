/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      maxWidth: {
        '7xl': '100%',
      },
      colors: {
        navy: {
          900: '#111827',
          800: '#1E293B',
        },
        brand: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          400: '#818CF8',
          500: '#6366F1',
          600: '#5145CD',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        violetBrand: {
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        cyanBrand: {
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
        },
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(17, 24, 39, 0.06), 0 2px 8px -2px rgba(81, 69, 205, 0.04)',
        glow: '0 10px 30px -5px rgba(81, 69, 205, 0.28)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-12px) translateX(6px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        gradientShift: 'gradientShift 10s ease infinite',
        shimmer: 'shimmer 1.8s linear infinite',
      },
    },
  },
  plugins: [],
};
