import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'] },
      colors: { ink: '#111111', paper: '#f7f7f5' },
      boxShadow: { soft: '0 10px 40px rgba(0,0,0,0.08)' },
    },
  },
  plugins: [],
};
export default config;
