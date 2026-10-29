# MonoFold

React + TypeScript + Vite rebuild of the MonoFold marketing site.

## Scripts

```bash
npm install
npm run dev        # local dev server on http://localhost:5173
npm run build      # type-check, then production build to dist/
npm run preview    # serve dist/ locally
npm run lint       # oxlint over src/
npm run format     # prettier over src/ and index.html
npm test           # runtime tests, needs Node 22.18 or newer
```

## Layout

- `src/app/routes.tsx`: the URL-to-page table. Each page is lazy-loaded, with the same URL as the original page (`/pricing`, `/post/...`). Unknown URLs show the 404 page.
- `src/pages/`: one component per original HTML page, with markup converted to JSX.
- `src/runtime/`: runtime that applies page head data (`<html>` attributes, head styles, meta tags) before render, then loads the original vendor scripts (jQuery, Webflow runtime, GSAP, Lenis) in their original order.
- `public/css`, `public/js`, `public/images`: the original stylesheet, vendor scripts and images, at the same paths.
- `legacy/`: the original static site, kept as a reference until the migration is verified.

## Deployment

The app uses clean URLs, so the host must serve `index.html` for unknown paths (single-page app fallback).

## Known gaps

- Pages are client-rendered, so crawlers see only the default `<title>` in `index.html` unless the site is prerendered or server-rendered.
- The animations still run on the Webflow runtime and the vendor scripts in `public/js`.
- Form submissions, the password page and the Webflow-era links point at `monofold.invalid`, which does not resolve.
