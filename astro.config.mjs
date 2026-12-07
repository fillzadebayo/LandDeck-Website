import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.SITE_URL || 'https://withlanddeck.com';

export default defineConfig({
  site: siteUrl,
  base: '/',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/blog'),
    }),
  ],
  redirects: {
    '/blog': {
      status: 301,
      destination: '/insights',
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  },
});
