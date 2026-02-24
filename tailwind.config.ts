import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: '#f9fafb',
        ink: '#111827',
        long: '#047857',
        short: '#b91c1c',
        neutral: '#374151',
      },
    },
  },
  plugins: [],
};

export default config;
