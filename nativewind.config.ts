import { type Config } from 'tailwindcss';
import { nativewind } from 'nativewind/tailwind';

const config = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [nativewind],
} satisfies Config;

export default config;


