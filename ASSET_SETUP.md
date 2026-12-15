# Add the Brar website photo bundle

1. Download the optimized photo bundle shared in the project chat: `brar-website-assets.zip`.
2. Open the GitHub repository: https://github.com/aknovadigital/brar-buffet-dhaba
3. Select **Add file → Upload files**.
4. Upload the ZIP file to the repository root. Keep the exact name `brar-website-assets.zip`.
5. Commit the upload to `main`.

The repository's `postinstall` script extracts the bundled `public/images` directory during install/build. The pages already reference those local image paths.

Included images:
- `interior-01.webp` — main interior / hero
- `interior-02.webp` — mural and seating
- `interior-03.webp` — dining-area photography
- `interior-04.webp` — interior detail
- `food-rice.webp`, `food-momos.webp`, `food-starter.webp` — food highlights
- `exterior.webp` — storefront

The original full-resolution archive remains the source of truth.
