/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Official Brand Color 1: #082E3B (Deep Midnight Teal)
        teal: {
          50: '#F0F8FA',
          100: '#E1F2F7',
          200: '#C2E4EE',
          300: '#94CFE0',
          400: '#5FB5CF',
          500: '#2E88A8',
          600: '#1E6F8C',
          700: '#14576E',
          800: '#0E4355',
          900: '#082E3B', // Brand Core Teal
          950: '#04161C', // Darkest Teal Midnight
        },
        // Official Brand Color 2: #B99474 (Warm Sandstone Bronze / Caramel Gold)
        bronze: {
          50: '#FAF6F2',
          100: '#F5ECE4',
          200: '#EADACB',
          300: '#DAC2AC',
          400: '#C9AA8F',
          500: '#B99474', // Brand Core Bronze
          600: '#A6805E',
          700: '#8E6B4B',
          800: '#6F5238',
          900: '#4F3A27',
        },
        // Legacy aliases mapped to new brand identity for backward compatibility & ultra cohesion
        gold: {
          50: '#FAF6F2',
          100: '#F5ECE4',
          200: '#EADACB',
          300: '#DAC2AC',
          400: '#C9AA8F',
          500: '#B99474',
          600: '#A6805E',
          700: '#8E6B4B',
          800: '#6F5238',
          900: '#4F3A27',
        },
        charcoal: {
          50: '#F0F8FA',
          100: '#E1F2F7',
          200: '#C2E4EE',
          300: '#94CFE0',
          400: '#5FB5CF',
          500: '#3A5C68',
          600: '#1E4554',
          700: '#143845',
          800: '#0E4355',
          900: '#082E3B', // Deep Midnight Teal
          950: '#04161C', // Darkest Midnight
        },
        sand: {
          50: '#FAF8F5',
          100: '#F5ECE4',
          200: '#EFE7DE',
          300: '#E2D7CB',
          400: '#D5C5B5',
          500: '#B99474',
        }
      },
      fontFamily: {
        brand: ['Kitami', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['Kitami', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(8, 46, 59, 0.06), 0 2px 6px -1px rgba(8, 46, 59, 0.04)',
        'elevated': '0 20px 40px -15px rgba(8, 46, 59, 0.12), 0 0 1px 1px rgba(8, 46, 59, 0.06)',
        'brand': '0 10px 30px -10px rgba(185, 148, 116, 0.4)',
        'teal': '0 10px 30px -10px rgba(8, 46, 59, 0.5)',
      }
    },
  },
  plugins: [],
}
