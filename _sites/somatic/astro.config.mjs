import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  base: process.env.BASE_PATH || '/',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false }
});
