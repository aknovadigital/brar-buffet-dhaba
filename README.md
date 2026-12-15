# Brar Buffet & Dhaba

A static, responsive restaurant website for Brar Buffet & Dhaba, Mohali.

## Hosting
- Source: GitHub
- Hosting: GitHub Pages
- Framework: Next.js static export
- Public URL: https://aknovadigital.github.io/brar-buffet-dhaba/

## Pages
- Home — restaurant introduction and dining highlights.
- Our Story (/about) — 15 sequential, full-screen HTML/CSS sections based on the supplied About Us PDF. The PDF pages are recreated as web layouts, not displayed as screenshots.
- Buffet & Pricing (/pricing) — ₹378 unlimited vegetarian buffet and à la carte enquiry. No à la carte price is displayed.
- Contact (/contact) — two Mohali outlets, phone links, map directions and WhatsApp enquiry.

## Brand direction
- Deep burgundy #651D2C
- Warm ivory #F5EDDF
- Antique gold #B99A69
- No black or charcoal.

## Source details
Brar's hospitality story is founded by Gurdarshan Singh Brar in 1997, and includes Brar Catering and Brar Buffet & Dhaba.

**Sector 61 outlet**  
SCF 108, Phase 7, Sector 61, Mohali, Punjab 160062. Near Axis Bank.  
+91 98765 12117

**Sector 60 outlet**  
SCO 50–51, Ground & First Floor, Phase 3B2, Sector 60, Mohali, Punjab 160059. Near Axis Bank.  
+91 98146 02117

## Images
Original restaurant and food images are extracted from `brar-website-assets.zip` into `public/images` during install. The logo should be available at `public/images/brar-logo.webp`.

## Local development
```bash
npm install
npm run dev
```

## Deployment
GitHub Actions builds the static export into `out/` and publishes it to GitHub Pages. The repository must have **Settings → Pages → Build and deployment → Source: GitHub Actions** selected.
