import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(29 78 216)', // blue-700
        secondary: 'rgb(71 85 105)', // slate-600
        accent: 'rgb(245 158 11)', // amber-500
        surface: 'rgb(255 255 255)', // white
        background: 'rgb(248 250 252)', // slate-50
        muted: 'rgb(148 163 184)', // slate-400
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        card: '1.5rem',
        section: '3rem',
      },
      borderRadius: {
        card: '0.75rem',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};

export default config;
