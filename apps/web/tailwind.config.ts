import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#e6ecff',
          500: '#3b5bdb',
          600: '#2848c7',
          900: '#1a2a63',
        },
      },
    },
  },
  plugins: [],
};
export default config;
