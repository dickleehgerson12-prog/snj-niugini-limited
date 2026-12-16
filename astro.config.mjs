import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://geeandsons.com.pg',
  vite: {
    plugins: [tailwindcss()],
  },
});