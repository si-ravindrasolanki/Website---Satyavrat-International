import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Emit /about.html instead of /about/index.html so every internal
  // link (which uses .html) resolves on any static host, incl. file://.
  build: { format: "file" },

  // If deploying to a subpath (e.g. GitHub Pages project site), set:
  //   site: 'https://<user>.github.io',
  //   base: '/<repo-name>',
});
