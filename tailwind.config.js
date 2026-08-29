/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FBF9FF',
          100: '#F3EFFF',
          200: '#E6DCFF',
          300: '#D1BEFF',
          400: '#B294FF',
          500: '#8E67F6',
          600: '#7547E8',
          700: '#5E31D0',
          800: '#4E27AF',
          900: '#41228E',
        },
        rose: {
          50: '#FFF5F7',
          100: '#FFE6EC',
          200: '#FFCCD8',
          300: '#FFA3B8',
          400: '#F86E91',
          500: '#E04770',
          600: '#C72F57',
        },
        sage: {
          50: '#F3F8F8',
          100: '#E4EFEF',
          200: '#C9DFE0',
          300: '#A4C6C8',
          400: '#74A7AA',
          500: '#4E878C',
          600: '#3D6C70',
        },
        amber: {
          50: '#FFFDF5',
          100: '#FEF9E3',
          200: '#FDF0B8',
          300: '#FBE283',
          400: '#F7CE4B',
          500: '#E8B11B',
          600: '#C8900E',
        },
        surface: {
          50: '#FAF9F8',
          100: '#F4F2F0',
          200: '#EBE7E4',
          300: '#D8D2CD',
          800: '#2A2A32',
          900: '#1D1D24',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(124, 110, 230, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'soft-lg': '0 10px 30px -4px rgba(124, 110, 230, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.04)',
        'soft-xl': '0 20px 40px -6px rgba(124, 110, 230, 0.16), 0 8px 16px -3px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 25px rgba(142, 103, 246, 0.25)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
