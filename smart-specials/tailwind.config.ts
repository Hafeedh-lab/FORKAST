import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sea-green': '#38845C',
        seasalt: '#FAFAFA',
        'air-force-blue': '#5387AD',
        'ash-gray': '#BDCBBE',
        'caf-noir': '#473625',
        'card-hover': '#F3F4F6',
        'badge-bg': '#FEF3C7',
        'badge-text': '#92400E',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
