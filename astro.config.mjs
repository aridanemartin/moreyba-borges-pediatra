import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sanity from '@sanity/astro';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const env = { ...loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), ''), ...process.env };
const projectId = env.PUBLIC_SANITY_PROJECT_ID ?? 'v4d6mh6d';
const dataset = env.PUBLIC_SANITY_DATASET ?? 'production';

export default defineConfig({
  site: env.PUBLIC_SITE_URL ?? 'https://moreyba-borges-pediatra.vercel.app',
  integrations: [
    // Panel de edición en /admin (Sanity Studio incrustado).
    sanity({ projectId, dataset, useCdn: false, studioBasePath: '/admin' }),
    react(),
    sitemap({ filter: (page) => !page.includes('/admin') }),
  ],
});
