import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://inkwrighttech.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
