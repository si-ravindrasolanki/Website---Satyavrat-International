# Satyavrat International — Website

Marketing/export website for Satyavrat International, built with [Astro](https://astro.build).

## Tech stack

- **Astro 5** — static-site generator. Outputs plain HTML (fast + SEO-friendly), no runtime JS framework.
- Vanilla CSS + vanilla JS (kept from the original design, unchanged).
- Zero cost to build and host (Netlify / Vercel / Cloudflare Pages / GitHub Pages free tiers).

## Getting started

```bash
npm install      # install dependencies (first time only)
npm run dev      # start dev server at http://localhost:4321
npm run build    # generate the static site into dist/
npm run preview  # preview the production build locally
```

## Project structure

```
src/
  layouts/Layout.astro     ← <head> (fonts, meta, title) + Nav + Footer, wraps every page
  components/Nav.astro      ← site navigation + mobile menu  (single source of truth)
  components/Footer.astro   ← site footer                    (single source of truth)
  pages/
    index.astro             → /index.html   (home)
    about.astro             → /about.html
    products.astro          → /products.html
    product.astro           → /product.html   (reads ?id=<slug> client-side)
    certifications.astro    → /certifications.html
    contact.astro           → /contact.html
public/                     ← images (served from the site root, e.g. /makhana.jpg)
dist/                       ← build output (generated; git-ignored)
```

The nav and footer now live in **one** file each, so adding a page or changing a link
is a single edit — the copy-paste navigation bug can no longer recur.

Pages are emitted with `build.format: "file"` (see `astro.config.mjs`), so every route is a
real `.html` file (`/about.html`, `/product.html?id=cashew`, …). This makes internal links
work on any static host, including opening files directly.

## Adding / editing a product

Product pages are driven by the `PRODUCTS` data object inside `src/pages/product.astro`
and rendered client-side from the `?id=` query string
(e.g. `/product.html?id=cashew`). Add a new entry to that object to add a product.
> Future improvement: move `PRODUCTS` into `src/data/products.json` for cleaner editing.

## Deploying

Run `npm run build` and deploy the `dist/` folder to any static host.
For a GitHub Pages *project* site, uncomment `site` / `base` in `astro.config.mjs`.

## Legacy

The original hand-coded static site is preserved in
`Satyavrat International - Website/` for reference. It can be deleted once the
Astro version is confirmed in production.
