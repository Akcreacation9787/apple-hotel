// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f5f2',
          100: '#dce8e0',
          200: '#b9d1c1',
          300: '#8eb49d',
          400: '#64967a',
          500: '#477d60',
          600: '#35644c',
          700: '#2c5040',
          800: '#264035',
          900: '#1a3a2a',
          950: '#0d1f16',
        },
        mist: {
          50: '#fafbfa',
          100: '#f0f4f2',
          200: '#e2e9e5',
          300: '#cdd8d1',
          400: '#aebfb4',
          500: '#8fa596',
          600: '#728979',
          700: '#5b6e61',
          800: '#4b594f',
          900: '#3f4b43',
          950: '#232b26',
        },
        lake: {
          50: '#f2f6f8',
          100: '#e4edf1',
          200: '#c9dae3',
          300: '#a3bfd0',
          400: '#749eb7',
          500: '#5480a0',
          600: '#436888',
          700: '#38566f',
          800: '#31475c',
          900: '#2c3d4e',
          950: '#19252f',
        },
        walnut: {
          50: '#f8f5f3',
          100: '#ede7e2',
          200: '#dbd0c5',
          300: '#c4b0a0',
          400: '#ac8d77',
          500: '#97745e',
          600: '#85604e',
          700: '#704f42',
          800: '#5e4339',
          900: '#4f3931',
          950: '#2c1d18',
        },
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'gradient-mist': 'linear-gradient(180deg, rgba(240,244,242,0) 0%, rgba(240,244,242,0.95) 100%)',
        'gradient-dark-mist': 'linear-gradient(180deg, rgba(13,31,22,0) 0%, rgba(13,31,22,0.95) 100%)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'mist-drift': {
          '0%': { transform: 'translateX(-5%) translateY(0)' },
          '50%': { transform: 'translateX(5%) translateY(-2%)' },
          '100%': { transform: 'translateX(-5%) translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'mist-drift': 'mist-drift 20s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;