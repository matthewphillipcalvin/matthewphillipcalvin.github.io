import { defineConfig } from 'astro/config';
// SITE_URL and BASE_PATH only matter once the site has a real address.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  build: { format: 'file', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
