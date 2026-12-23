# RAWTHREAD

> *Every Moment Deserves a Memory.*

A minimalist, editorial digital greeting and creative template marketplace built with React, Vite, Tailwind CSS, and Lucide React.

## Current Phase

This repository contains **Phase 1 — Homepage & Visual Identity**:
- Warm ivory, cream, charcoal, and subtle pastel visual design system (`Cormorant Garamond` + `Plus Jakarta Sans`).
- Editorial Hero section with layered greeting card mockups.
- **Explore by Occasion** — 8 occasion cards (`Birthday`, `Anniversary`, `Love & Romance`, `Friendship`, `Wedding`, `Invitations`, `Festivals`, `Special Moments`) with bespoke archival stationery artwork (ready to swap for uploaded photography).
- **Curated for You** — Functional category filtering connected to a reusable responsive template grid with an honest empty state (no fake/placeholder products).
- **New Arrivals** — Ready to dynamically render newly published owner-uploaded templates.
- **How It Works**, **Brand Story**, **Newsletter**, **Search Overlay**, **Shopping Bag Drawer**, **Account Modal**, and **Footer** legal modals.

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

This project includes a ready-to-use GitHub Actions workflow (`.github/workflows/deploy.yml`) and uses relative asset paths (`base: './'` in `vite.config.js`), so it deploys smoothly to any `https://<username>.github.io/<repo>/` URL.

1. Create a new repository on GitHub (for example, `rawthread`).
2. Push this project to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial RAWTHREAD homepage"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Every push to `main` will automatically build and publish your live site.
