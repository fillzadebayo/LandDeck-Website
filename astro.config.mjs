import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://withlanddeck.com',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/blog') && !page.includes('/process') && !page.includes('/services'),
    }),
  ],
  redirects: {
    '/blog': {
      status: 301,
      destination: '/insights',
    },
    '/process': {
      status: 301,
      destination: '/approach',
    },
    '/services': {
      status: 301,
      destination: '/what-we-do',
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
