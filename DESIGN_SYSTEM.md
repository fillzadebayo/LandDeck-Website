# LandDeck Design System Documentation

All visual design decisions are centralised as CSS custom properties in `src/styles/tokens.css` and wired into Tailwind CSS v4 via `@theme` in `src/styles/global.css`. Updating a token in `tokens.css` propagates consistently across every page and component.

---

## 1. Colour Palette

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--color-brand-primary` | `#2E1B4E` | Deep Plum — primary headings, body ink, primary CTAs, quote dividers, dark accents |
| `--color-brand-dark` | `#1D1034` | Deep Indigo — footer background, bottom CTA overlay scrim, modal backdrop |
| `--color-brand-secondary` | `#7F5CA7` | Soft Violet — eyebrow labels, inline links, active/hover states, focus outlines |
| `--color-brand-accent` | `#CC58A1` | Magenta Accent — navigation active indicator underline, `Read more` links, label highlights |
| `--color-bg-primary` | `#FFFFFF` | Primary page canvas |
| `--color-bg-surface` | `#F9F8FB` | Soft lavender alternating band background |
| `--color-bg-subtle` | `#F3F2F5` | Secondary button rest fill |
| `--color-bg-hover` | `#F5F2F8` | Subtle card hover tint & image placeholder surface |
| `--color-bg-dark-media` | `#1F1F21` | Neutral dark media showcase backdrop |
| `--color-text-muted` | `#756D84` | Form placeholders & muted metadata |
| `--color-border-hairline` | `#EAE6F0` | Structural section dividers, card hairlines, input borders |
| `--color-border-subtle` | `#E6E2EE` | Secondary button borders |

**Contrast Rules**
- Standard body text and display headlines always use `#2E1B4E` on `#FFFFFF` / `#F9F8FB`.
- Links use `#7F5CA7` (hover `#CC58A1`) or `#CC58A1` (hover `#2E1B4E`).
- Text over photography (`WhatWeDoAccordion`, `BottomCta`) uses crisp `#FFFFFF` over dark linear scrims.

---

## 2. Typography

### Font Families
- **Display & UI Sans**: `--font-display` / `--font-sans` → `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (self-hosted via `@fontsource/inter`: weights `300`, `400`, `500`, `600`, `700`)
- **Monospace**: `--font-mono` → `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` (used for index numbers `01`–`05`, turnaround metrics, phone numbers, and tabular counts)

### Typographic Hierarchy & Kerning

| Role | Font Weight | Letter Spacing (Kerning) | Line Height | Scale |
| :--- | :--- | :--- | :--- | :--- |
| **Display & Headlines (`h1`–`h4`, `.font-display`)** | `600` (Semibold) | `--tracking-display` (`-0.075em`) | `1.01` – `1.14` | Hero `3.25rem` → `4.75rem`; Page H1 `2.25rem` → `3.5rem`; Case Study H1 `2.25rem` → `4.25rem` |
| **Standard Body Copy (`.body-copy`, `html`, `body`)** | `300` (Light) | `--tracking-body` (`-0.05em`) | `1.55` | `15px` (`--text-body: 0.9375rem`) |
| **Eyebrow Labels (`.eyebrow-label`)** | `500` (Medium) | `--tracking-eyebrow` (`0.02em`) | `1.4` | `12px` uppercase |
| **Section Eyebrows (`.eyebrow-text`)** | `500` (Medium) | `--tracking-ui` (`-0.03em`) | `1.4` | `13px` title case |
| **Buttons & Inline Links** | `400` / `500` | `--tracking-ui` (`-0.03em`) | `1.2` | `14px` |

---

## 3. Spacing & Layout System

### Container Grid
- **Max Content Width**: `--container-max-width: 80rem` (`1280px`, Tailwind `max-w-7xl`)
- **Horizontal Padding**: `--container-px-mobile: 1.5rem` (`24px`), `--container-px-desktop: 2rem` (`32px` at `>= 640px`)
- **Sticky Header Height**: `--header-height: 4rem` (`64px`)

### Responsive Breakpoints
- Mobile-first base (`< 640px`)
- `sm`: `640px`
- `md`: `768px` (2-column grids, desktop horizontal navigation)
- `lg`: `1024px` (12-column editorial splits, 3-column grids, horizontal accordion)
- `xl`: `1280px`

### Section Vertical Rhythm
- Standard bands: `py-16 sm:py-20` or `py-20 sm:py-28` (`5rem` to `7rem`), separated by `1px solid var(--color-border-hairline)` hairlines and alternating `#FFFFFF` / `#F9F8FB` bands.

---

## 4. Radii, Borders, Transitions & Z-Index

| Token | Value | Application |
| :--- | :--- | :--- |
| `--radius-button` | `3px` | Primary/secondary CTA buttons, form fields, filter tabs, scroll buttons |
| `--radius-card` | `0.75rem` | Horizontal photo accordion cards (`WhatWeDoAccordion`) |
| `--radius-pill` | `9999px` | Industry filter pills & `Explore all services` button |
| Editorial Cards & Frames | `0px` (`--radius-none`) | Unboxed borderless Case Study cards, Insight cards, Quotes, and Image frames |
| `--border-width-accent` | `2px solid #2E1B4E` | Bottom divider beneath each client testimonial quote |
| `--duration-fast` / `--duration-base` / `--duration-slow` | `150ms` / `200ms` / `300ms` | Button colour shifts, border transitions, card hover zooms |
| `--z-header` / `--z-modal` | `40` / `50` | Sticky navigation bar and native `<dialog>` reader overlay |

**Motion Accessibility**: Under `@media (prefers-reduced-motion: reduce)`, `.animate-marquee` is disabled, `scroll-behavior` reverts to `auto`, and transitions collapse cleanly.

---

## 5. Core Reusable Components

| Component | Path | Responsibility |
| :--- | :--- | :--- |
| `BaseLayout.astro` | `src/layouts/BaseLayout.astro` | Global HTML shell, skip-to-content link, `Seo`, `Navbar`, `Footer` |
| `Seo.astro` | `src/components/global/Seo.astro` | Dynamic title, description, canonical URL, OpenGraph, Twitter/X cards, JSON-LD |
| `Navbar.astro` | `src/components/navigation/Navbar.astro` | Sticky 3-zone header with active underline indicator & accessible mobile drawer |
| `Footer.astro` | `src/components/navigation/Footer.astro` | 4-column studio footer & direct contact metadata |
| `BottomCta.astro` | `src/components/global/BottomCta.astro` | Full-bleed dark CTA strip with optimised background photography |
| `OptimizedMedia.astro` | `src/components/ui/OptimizedMedia.astro` | Automatic WebP optimization via `astro:assets`, lazy loading, GIF preservation |
| `CaseStudyCard.astro` | `src/components/ui/CaseStudyCard.astro` | Borderless project card (`carousel-2col`, `carousel-3col`, `grid` variants) with hover title underline |
| `InsightCard.astro` | `src/components/ui/InsightCard.astro` | Borderless insight card linking to SEO `/insights/[slug]` & triggering quick reader `<dialog>` |
| `ArticleModal.astro` | `src/components/ui/ArticleModal.astro` | Accessible native HTML `<dialog>` article reader with Escape/backdrop close |
| `ContactForm.astro` | `src/components/forms/ContactForm.astro` | Client-validated brief intake form with ARIA alert states & confirmation summary |
| `NewsletterForm.astro` | `src/components/forms/NewsletterForm.astro` | Email validation & instant confirmation widget |
