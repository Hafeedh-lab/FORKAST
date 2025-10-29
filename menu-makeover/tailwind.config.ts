import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'sea-green': '#38845C',
        seasalt: '#FAFAFA',
        'air-force-blue': '#5387AD',
        'ash-gray': '#BDCBBE',
        'caf-noir': '#473625',
        'status-pending': '#FCD34D',
        'status-in-review': '#60A5FA',
        'status-approved': '#34D399',
        'status-rejected': '#F87171',
        'priority-vip': '#DC2626',
        'priority-high': '#F59E0B',
        'priority-standard': '#6B7280',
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
