# OM SAIRAM TELECOM — Official Store Website

Modern, fast, mobile-first static storefront for **OM SAIRAM TELECOM** (Rabindrapally, Kestopur, Kolkata — +91 98317 79007).

## Free Hosting on GitHub Pages (2 Working Ways)

This repo is pre-configured for **zero-error** GitHub Pages hosting with relative asset paths (`base: './'`), `.nojekyll`, `404.html`, a pre-built `docs/` folder, and a fixed `.github/workflows/deploy.yml` workflow.

### Option 1 — Instant Publish (Recommended if you got a `404` or uploaded files on the web)
1. Push or upload all files (including the **`docs/`** folder) to your public GitHub repository's `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, pick **Deploy from a branch**.
4. Select branch **`main`** and folder **`/docs`**, then click **Save**.
5. Wait ~30–60 seconds and open the URL shown at the top of **Settings → Pages** (with the trailing `/`).

### Option 2 — Automatic Builds via GitHub Actions
1. Push the repo (including `.github/workflows/deploy.yml`) to `main` or `master`.
2. Open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Open the **Actions** tab and confirm **Deploy to GitHub Pages** finishes with a green checkmark (you can also click **Run workflow** manually).

### Rebuilding `docs/` After Code Changes
If you edit files in `src/` and use Option 1 (`/docs`), run:
```bash
npm run build:pages
```

### Optional: Custom Domain & SEO
After publishing, replace `./` in `public/robots.txt` and `public/sitemap.xml` with your full live URL (for example `https://<your-username>.github.io/<repo-name>/`), then run `npm run build:pages` or push to trigger GitHub Actions.

## Updating Photos, Video & Social Links
- **Update storefront photo or YouTube video**: Edit `STOREFRONT_PHOTO` and `STOREFRONT_VIDEO` in `src/components/StoreGallerySection.tsx`.
- **Add/update Facebook & Instagram links**: Edit `BUSINESS.social` in `src/utils/enquiry.ts`.
