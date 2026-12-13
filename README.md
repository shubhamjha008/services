# Services website

Personal website for website, app and WhatsApp campaign services.
Built with [Astro](https://astro.build) and plain CSS. It outputs static HTML, so any static host works.

Lighthouse (mobile, local build): Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100 on both the home and contact pages.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321, live reload
npm run build     # production build into dist/
npm run preview   # serve dist/ locally
```

Requires Node 20 or newer (see "Upgrading" below).

## Before you go live: edit these

| What | Where |
|---|---|
| Name, email, WhatsApp number, prices, LinkedIn/GitHub | `src/config.ts` |
| **Contact form key** (required for email inquiries) | `src/config.ts` → `web3formsKey` |
| Portfolio projects (show, hide, add) | `src/data/projects.ts` |
| Page text | `src/pages/index.astro`, `src/pages/contact.astro` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` tokens) |

### Contact form (emails inquiries to you)

The site has no server, so the form posts to **Web3Forms** (free tier, about 250 submissions a month).

1. Go to https://web3forms.com, enter the email address where you want inquiries, and copy the access key they email you.
2. Paste it into `web3formsKey` in `src/config.ts`.
3. Rebuild and deploy. Then submit a test inquiry from the live site and check your inbox (and spam folder the first time).

The key is designed to be public and can only send to the email you registered. Until a key is set, the form shows a message asking visitors to use WhatsApp or email instead.

### Portfolio

`src/data/projects.ts` has an entry for Analec Resonate and one for small-business websites. **Check the wording and tech stack against your actual role.** To add an individual client site, copy the template entry at the bottom, fill it in and set `show: true`.

## Deploy option A: GitHub Pages

A ready workflow is in `.github/workflows/deploy.yml`. It builds and deploys on every push to `main`, and sets the correct URL and sub-path automatically.

1. Create a repo on GitHub:
   - `<username>.github.io` makes the site live at `https://<username>.github.io/`
   - any other name, e.g. `services-website`, makes it live at `https://<username>.github.io/services-website/`
2. Push this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial site"
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab, wait for "Deploy to GitHub Pages" to go green, and the URL appears in the run summary.

Custom domain: Settings → Pages → Custom domain, then add the DNS records GitHub shows.

## Deploy option B: Cloudflare Pages

1. Push the repo to GitHub as above (the workflow can stay; it doesn't affect Cloudflare).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: `NODE_VERSION` = `20`, and `SITE_URL` = your live URL (e.g. `https://yourname.pages.dev`), which is used for canonical links
4. Save and deploy. Cloudflare gives you a `*.pages.dev` URL and can attach a custom domain.

No Git? Run `npm run build` and drag the `dist/` folder into **Workers & Pages → Create → Pages → Upload assets**.

## Project structure

```
src/
  config.ts            site settings (edit me)
  data/projects.ts     portfolio entries
  layouts/Base.astro   <head>, header, footer, shared scripts
  components/IconSprite.astro
  pages/
    index.astro        home page
    contact.astro      contact form (Web3Forms)
    thanks.astro       shown after a no-JavaScript form submission
    404.astro
  styles/global.css    design tokens and shared styles
public/                favicon, robots.txt, .nojekyll
```

## Performance and accessibility notes

- CSS is inlined, there are no render-blocking requests, and there is a single self-hosted font file with preload.
- Sections below the fold use `content-visibility: auto`, and every animation uses transform or opacity only.
- All animation stops when the visitor has "reduce motion" turned on.
- Text colours meet WCAG AA contrast, and the page has landmarks, a skip link, visible focus, labelled form fields with inline errors, and keyboard-operable menus and FAQ.
- The contact form still works with JavaScript disabled: it posts straight to Web3Forms and redirects to `/thanks/`.

## Upgrading

The project is pinned to **Astro 5.18** because this machine runs Node 20. `npm audit` lists Astro advisories that are fixed only in Astro 7. They concern server rendering, server islands, image endpoints and the dev server, none of which a static build like this uses. Node 20 itself is end-of-life, so when you can:

1. Install Node 22 LTS.
2. Run `npm install astro@latest`, then `npm run build` and check the pages.
3. Change `node-version: 20` to `22` in `.github/workflows/deploy.yml` (and `NODE_VERSION` on Cloudflare).
