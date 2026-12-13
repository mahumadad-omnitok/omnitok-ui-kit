import type { Config } from 'tailwindcss';
import preset from './tailwind.preset.js';

const config: Config = {
  presets: [preset],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  // .kicker has no user inside the kit but styles.css has to ship it
  safelist: ['kicker'],
};

export default config;
