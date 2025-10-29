import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sea-green': '#38845C',
        seasalt: '#FAFAFA',
        'air-force-blue': '#5387AD',
        'ash-gray': '#BDCBBE',
        'caf-noir': '#473625',
        success: '#38845C',
        info: '#5387AD',
        warning: '#F59E0B',
        error: '#EF4444',
      },
      fontFamily: {
        heading: ['DM Sans', 'sans-serif'],
        body: ['Clash Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
