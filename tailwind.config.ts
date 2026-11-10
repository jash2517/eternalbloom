import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'cloud-white': '#FCFBF8',
        'cloud-blue': '#EFF8FC',
        'sky-blue': '#B9DFF3',
        'amber-red': '#BD432B',
        navy: '#173653',
      },
      fontFamily: {
        heading: ['Fredoka', 'Trebuchet MS', 'sans-serif'],
        body: ['Nunito', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
