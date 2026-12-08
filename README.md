# LandDeck — Astro Website

Production static website for **LandDeck** (`withlanddeck.com`), built with **Astro**, **Tailwind CSS v4**, **Astro Content Collections**, and a centralised CSS custom-property design token architecture.

## Tech Stack

- **Framework**: Astro (static output, file-based routing, zero-JS static pages by default with lightweight vanilla TypeScript scripts only for genuine client interactions)
- **Styling & Design System**: Tailwind CSS v4 (`@tailwindcss/vite`) layered over centralised CSS variables in `src/styles/tokens.css` and `src/styles/global.css`
- **Fonts**: Self-hosted `@fontsource/inter` (weights 300–700) and `@fontsource/jetbrains-mono` (weights 400–500)
- **Images**: Optimised responsive WebP assets generated via `astro:assets` + `sharp` (`src/components/ui/OptimizedMedia.astro`)
- **Content Management**: Validated Astro Content Collections (`src/content.config.ts`) for case studies and insight articles
- **Technical SEO**: Reusable `Seo.astro` component, canonical URLs, Open Graph & Twitter/X cards, Schema.org JSON-LD (`ProfessionalService`, `BreadcrumbList`, `CreativeWork`, `Article`), `@astrojs/sitemap`, and `robots.txt`

## Project Structure

```text
├── astro.config.mjs           # Astro configuration, sitemap, redirects, port 3000 server
├── tsconfig.json              # Strict Astro TypeScript config
├── DESIGN_SYSTEM.md           # Full design token & component reference
├── public/
│   └── assets/aistudio/       # Static backup assets and animated GIFs
└── src/
    ├── assets/                # Source photography & portfolio images optimised at build time
    ├── components/
    │   ├── forms/             # ContactForm & NewsletterForm with accessible client validation
    │   ├── global/            # Seo & BottomCta
    │   ├── navigation/        # Navbar & Footer
    │   ├── sections/          # Hero, WhyLandDeck, WhyChooseUs, Accordion, Carousels, Testimonials
    │   └── ui/                # CaseStudyCard, InsightCard, ArticleModal, OptimizedMedia
    ├── config/                # Site-wide constants, nav links, logos (src/config/site.ts)
    ├── content/
    │   ├── case-studies/      # 7 Zod-validated JSON case study entries
    │   └── insights/          # 6 Zod-validated JSON insight articles
    ├── content.config.ts      # Content collection schemas
    ├── data/                  # Structured copy modules (services, industries, process, about, testimonials)
    ├── layouts/               # BaseLayout.astro
    └── pages/                 # File-based routes (/, /work, /work/[slug], /what-we-do, /industries, /about, /approach, /insights, /insights/[slug], /contact, /404, /robots.txt)
    ├── styles/
    │   ├── tokens.css         # Centralised CSS design tokens
    │   └── global.css         # Font imports, base typography, utilities, reduced-motion rules
    └── utils/
        ├── media.ts           # ImageMetadata resolver for optimised Astro images
        └── seo.ts             # Canonical URL and JSON-LD builders
```

## Getting Started

### Prerequisites

- Node.js `>= 20` (tested on Node `22.x`)
- npm `>= 10`

### Install Dependencies

```bash
npm install
```

### Run Development Server (Port 3000)

```bash
npm run dev
```

The site is served at `http://localhost:3000`.

### Type-Check & Lint

```bash
npm run lint
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

Static production output is written to `dist/`, including `/sitemap-index.xml`, `/robots.txt`, `/CNAME`, `/.nojekyll`, pre-rendered HTML routes, and responsive `.webp` image assets under `dist/_astro/`.

## Deploying to GitHub Pages & Custom Domain (`withlanddeck.com`)

1. Push changes to the `main` branch — `.github/workflows/deploy.yml` uses the official `withastro/action@v6` and `actions/deploy-pages@v4` workflow to install dependencies via `package-lock.json`, build `dist/`, and publish to GitHub Pages automatically.
2. Ensure no legacy branch-deploy, Jekyll (`jekyll-gh-pages.yml`), or `Create CNAME` / `Delete CNAME` workflows remain in `.github/workflows/` on GitHub.
3. In GitHub **Settings -> Pages**, set **Source** to **GitHub Actions** and confirm Custom domain is set to `withlanddeck.com` with **Enforce HTTPS** enabled. `public/CNAME` (`withlanddeck.com`) and `public/.nojekyll` are automatically copied into `dist/`.

## Maintaining Content

### Adding a Case Study

1. Add a new JSON file in `src/content/case-studies/<slug>.json` matching the schema in `src/content.config.ts`.
2. Place any new mockup photography in `src/assets/aistudio/` (and `public/assets/aistudio/` if referenced directly).
3. Run `npm run build` — Astro automatically generates `/work/<slug>`, updates `/work`, `/`, related carousels, and `sitemap-index.xml`.

### Adding an Insight Article

1. Add a new JSON file in `src/content/insights/<slug>.json` matching the `insights` schema in `src/content.config.ts`.
2. Both the `/insights` interactive reader modal and dedicated `/insights/<slug>` SEO article page update automatically on build.

### Updating Design Tokens

Edit CSS variables in `src/styles/tokens.css` (colours, font scales, kerning, spacing, radii, transitions). All components and utility classes reference these tokens centrally.
