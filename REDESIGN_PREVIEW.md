# Redesign sample (branch: `redesign/cinematic-homepage`)

A dark, cinematic homepage concept in red and gold, built with plain HTML, CSS and JavaScript. It lives in `public/redesign/` and does not touch the live Next.js pages.

## See it
- Local: `npm install && npm run dev`, then open `http://localhost:3000/redesign/`
- Built: `npm run build` copies it to `out/redesign/`, so it is served at `/redesign/` next to the normal site.

This branch does not deploy by itself. The GitHub Pages workflow only runs on `main`, so the live site is unaffected. To show the client a link, use a Cloudflare Pages preview deployment for this branch (build command `npm run build`, output directory `out`), then share `<preview-url>/redesign/`.

The sample page has `noindex` set so search engines will not list it.

## What is in it
- `public/redesign/index.html`, `css/styles.css`, `js/main.js`, `images/` (WebP photos)
- Smooth scrolling (Lenis), scroll animation (GSAP + ScrollTrigger), loaded from CDNs
- "Plan your visit" enquiry form
- `docs/redesign/schema.sql`: Supabase table for the form (not served publicly)

## Turn on the enquiry form
1. Run `docs/redesign/schema.sql` in the Supabase SQL editor.
2. Put the project URL and anon key in `public/redesign/js/config.js`.
3. Until then, the form opens WhatsApp with the details filled in.

## Brand note
The repo README lists the brand colours as burgundy, ivory and gold with no black. This sample uses a near-black background for the cinematic look. A burgundy-based version is a small change if the client prefers it.

## If the client approves
Either replace the `app/page.tsx` home page with this design, or move `public/redesign/index.html` to the site root and keep the Next pages for `/about`, `/pricing` and `/contact`.
