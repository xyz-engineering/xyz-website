# XYZ — Company Portfolio Website

Portfolio site for **XYZ**, a software engineering studio building operational
systems: ERP platforms, loan origination for banks, payments & reconciliation,
analytics, integrations and custom platforms.

Built with **React + Vite**, plain CSS (no UI framework), and `react-router-dom`
(HashRouter, so it works on any static host with zero server config).

## Pages

- `/` — Home: hero with animated systems schematic, solutions catalog, process, case study, principles, CTA
- `/solutions` — Detailed solution catalog with deep-link anchors (`#erp`, `#loan-origination`, …)
- `/about` — Studio story and facts
- `/contact` — Contact form (front-end only; wire `handleSubmit` in `src/pages/Contact.jsx` to Formspree/Basin/your API)

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## Deploy (free options)

**GitHub Pages (automated, included)**
1. Create a repo on GitHub and push this project to the `main` branch.
2. In the repo: Settings → Pages → Source → **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push.

**Netlify**
- Drag-and-drop the `dist/` folder at app.netlify.com/drop, or connect the repo
  (`netlify.toml` is included — build command and publish dir are preconfigured).

**Vercel**
- `npx vercel` in the project root, or import the repo at vercel.com.
  Framework preset: Vite. No extra config needed.

## Structure

```
src/
  components/   Nav, Footer, Schematic (animated hero SVG)
  pages/        Home, Solutions, About, Contact
  data/         solutions.js — single source for the solution catalog
  styles.css    design tokens + all styles
```

## Renaming the company

"XYZ" appears in: `index.html` (title/meta), `src/components/Nav.jsx` (logo),
`src/components/Footer.jsx`, and copy across `src/pages/`. Search-and-replace
`XYZ` and `xyz.example` when the real name lands.
