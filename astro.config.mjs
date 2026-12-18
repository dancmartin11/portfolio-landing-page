// @ts-check
import { defineConfig } from 'astro/config';

// The production domain is not chosen yet. Set `site` once it is, so
// canonical URLs, Open Graph URLs and the sitemap can be generated.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
