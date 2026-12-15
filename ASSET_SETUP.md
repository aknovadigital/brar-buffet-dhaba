# GitHub Pages deployment

The repository is configured for Next.js static export.

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Save the setting.
4. Pushes to `main` automatically build and deploy the `out/` folder.
5. The project site URL is https://aknovadigital.github.io/brar-buffet-dhaba/.

The repository is public, as required for GitHub Pages on the current free plan.

## Asset paths
The repository name is the GitHub Pages URL prefix. The Next.js `basePath` and local photo paths include `/brar-buffet-dhaba` for this project site. If a custom domain is connected later, remove that prefix from `next.config.mjs` and the explicit local asset paths.
