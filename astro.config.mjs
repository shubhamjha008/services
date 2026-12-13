// @ts-check
import { defineConfig } from 'astro/config';

/**
 * SITE_URL  – full origin of the live site, e.g. https://your-domain.com or https://user.github.io
 * BASE_PATH – sub-path when hosted at https://user.github.io/<repo>/ (e.g. "/services-website").
 *             Leave unset for a custom domain, a user site (<user>.github.io) or Cloudflare Pages.
 * The GitHub Actions workflow sets both automatically.
 */
const site = process.env.SITE_URL || undefined;
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: {
    // Inline all CSS into the HTML: no render-blocking stylesheet request.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
