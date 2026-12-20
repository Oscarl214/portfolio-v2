import type { Config } from 'tailwindcss';
const { nextui } = require('@nextui-org/react');
const { addDynamicIconSelectors } = require('@iconify/tailwind');

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        alpine: {
          obsidian: '#111411',
          pine: '#171C17',
          surface: '#1D231D',
          border: '#2B332A',
          cream: '#F3EFE6',
          stone: '#E7E0D2',
          ink: '#161916',
          muted: '#6E7469',
          mist: '#A7A498',
          sage: '#6E8063',
          gold: '#D6A75C',
          goldLight: '#E7C485',
          terracotta: '#B56733',
          khaki: '#C3B296',
        },
        primary: {
          DEFAULT: '#D6A75C',
          50: '#FCF8F0',
          100: '#F7EBD5',
          200: '#EED6AA',
          300: '#E4BC7A',
          400: '#D6A75C',
          500: '#C48F3E',
          600: '#A6722D',
          700: '#855825',
          800: '#6B4622',
          900: '#583A1E',
          950: '#311E0E',
        },
        martech: {
          50: '#F8F5EE',
          100: '#EFE8DA',
          200: '#DFD2B8',
          300: '#CCB68E',
          400: '#D6A75C',
          500: '#B56733',
          600: '#9A5428',
          700: '#7D4221',
          800: '#64351E',
          900: '#171C17',
          950: '#111411',
        },
      },
      animation: {
        scroll: 'scroll 40s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  darkMode: 'class',
  plugins: [
    require('daisyui'),
    addDynamicIconSelectors(),
    nextui({
      themes: {
        dark: {
          colors: {
            background: '#111411',
            foreground: '#F3EFE6',
            primary: {
              DEFAULT: '#D6A75C',
              500: '#D6A75C',
            },
          },
        },
        light: {
          colors: {
            background: '#F3EFE6',
            foreground: '#161916',
            primary: {
              DEFAULT: '#B56733',
              500: '#B56733',
            },
          },
        },
      },
    }),
  ],
};
export default config;
