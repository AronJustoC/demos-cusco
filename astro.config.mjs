import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
const index = process.env.INDEX === '1';
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  integrations: index ? [sitemap()] : [],
});
