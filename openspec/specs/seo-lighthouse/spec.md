# seo-lighthouse Specification

## Purpose

TBD - created by archiving change seo-lighthouse-optimization. Update Purpose after archive.

## Requirements

### Requirement: Site-wide and per-page SEO metadata
The website SHALL provide complete Next.js `Metadata` in `src/app/layout.tsx` with `metadataBase` set to `https://hush.harishanbalagan.com`, canonical alternates, Open Graph metadata (including a `1200x630` image), and Twitter card metadata, and SHALL provide page-specific metadata and canonical URL in `src/app/privacy/page.tsx`.

#### Scenario: Home page renders SEO metadata
- **WHEN** the static build outputs `index.html`
- **THEN** the HTML `<head>` includes `<link rel="canonical" href="https://hush.harishanbalagan.com">`, Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`), and Twitter card tags

#### Scenario: Privacy page renders page-specific metadata
- **WHEN** the static build outputs `privacy.html` (or `privacy/index.html`)
- **THEN** the HTML `<head>` includes a privacy-specific `<title>`, `<meta name="description">`, and `<link rel="canonical" href="https://hush.harishanbalagan.com/privacy">`

### Requirement: Static sitemap and robots directives
The website SHALL generate `sitemap.xml` and `robots.txt` compatible with `output: "export"` via `src/app/sitemap.ts` and `src/app/robots.ts` with `export const dynamic = "force-static"`.

#### Scenario: Sitemap lists public routes
- **WHEN** `next build` exports static assets
- **THEN** `out/sitemap.xml` is generated containing `https://hush.harishanbalagan.com/` and `https://hush.harishanbalagan.com/privacy`

#### Scenario: Robots allows crawling and references sitemap
- **WHEN** `next build` exports static assets
- **THEN** `out/robots.txt` is generated allowing all user agents and referencing `https://hush.harishanbalagan.com/sitemap.xml`

### Requirement: Structured data for Android application
The home page SHALL embed valid `SoftwareApplication` JSON-LD structured data describing Hush for Android, its free pricing (`price: "0"`), and its Google Play Store `downloadUrl`.

#### Scenario: JSON-LD script is present on home page
- **WHEN** the home page renders
- **THEN** a `<script type="application/ld+json">` element is present with `@type: "SoftwareApplication"`, `operatingSystem: "Android"`, and `downloadUrl` matching the Play Store link

### Requirement: Fast above-the-fold rendering and optimized demo media
The hero `<h1>` SHALL render immediately without animation delay or blur filter so LCP is not artificially delayed, `Inter` SHALL use `display: "swap"`, and `public/hush-demo.mp4` SHALL be compressed under 2 MB with a lightweight `poster` image and `preload="metadata"`.

#### Scenario: Hero headline paints without delay
- **WHEN** the home page loads
- **THEN** the `<h1>` element in `src/components/hero.tsx` has `delay: 0` and does not use `filterBlurIn`

#### Scenario: Demo video is compressed and has a poster
- **WHEN** `PhoneMockup` renders
- **THEN** `public/hush-demo.mp4` is smaller than 2 MB and the `<video>` element includes `poster="/hush-demo-poster.webp"`, `preload="metadata"`, and an `aria-label`

### Requirement: Accessible heading hierarchy, contrast, and internal links
The page SHALL maintain sequential heading levels (`h1` followed by `h2`), hide decorative emoji icons from assistive technology, meet WCAG AA text contrast for `--muted` on `--surface`, and use `next/link` for internal routes.

#### Scenario: Sequential headings and accessible icons
- **WHEN** `Hero` renders feature items
- **THEN** feature titles use `<h2>` (not `<h3>`) and decorative emoji `<span>` elements have `aria-hidden="true"`

#### Scenario: Navbar logo navigates home from any route
- **WHEN** a user clicks the Hush logo in `Navbar` while on `/privacy`
- **THEN** it navigates to `/` via `next/link`
