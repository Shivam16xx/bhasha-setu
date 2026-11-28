/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#FFF8EC',
          100: '#FEEFD6',
          200: '#FEDCAD',
          300: '#FDC47A',
          400: '#FBA64B',
          500: '#F4A340', // Primary Amber/Saffron anchor
          600: '#E08520',
          700: '#BA6512',
          800: '#944E13',
          900: '#794013',
        },
        indigo: {
          50: '#F0F3FA',
          100: '#DEE4F4',
          200: '#C1CDEB',
          300: '#94A9DC',
          400: '#6380CA',
          500: '#435FB5',
          600: '#2B3A67', // Primary Indigo anchor
          700: '#222F53',
          800: '#1C2642',
          900: '#171E34',
        },
        cream: {
          50: '#FFFFFF',
          100: '#FBF8F3', // Soft off-white background anchor
          200: '#F6F1E6',
          300: '#EDE4D1',
          400: '#DFD2B7',
          500: '#CDBE9F',
        },
        warmborder: '#E8E1D3',
        destructivered: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Kannada', 'sans-serif'],
        kannada: ['Noto Sans Kannada', 'sans-serif'],
        hindi: ['Noto Sans Devanagari', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'warm': '0 4px 20px -2px rgba(43, 58, 103, 0.08)',
        'warm-lg': '0 10px 25px -3px rgba(43, 58, 103, 0.12)',
        'saffron-glow': '0 0 0 4px rgba(244, 163, 64, 0.25)',
      },
    },
  },
  plugins: [],
}
