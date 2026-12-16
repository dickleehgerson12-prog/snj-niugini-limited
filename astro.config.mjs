import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://geeandsons.com.pg',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});