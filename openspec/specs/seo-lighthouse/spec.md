# seo-lighthouse Specification

## Purpose

TBD - created by archiving change seo-lighthouse-optimization. Update Purpose after archive.

## Requirements

### Requirement: Site-wide and per-page SEO metadata
The website SHALL provide complete Next.js `Metadata` in `src/app/layout.tsx` with `metadataBase` set to `https://hush.harishanbalagan.com`, canonical alternates consistent with `sitemap.xml`, Open Graph metadata (including a `1200x630` image), and Twitter card metadata, and SHALL provide page-specific metadata including `title`, `description`, `alternates.canonical`, `openGraph`, and `twitter` overrides in `src/app/privacy/page.tsx` and every guide page.

#### Scenario: Home page renders SEO metadata
- **WHEN** the static build outputs `index.html`
- **THEN** the HTML `<head>` includes `<link rel="canonical" href="https://hush.harishanbalagan.com">` (matching `sitemap.xml`), Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`), and Twitter card tags

#### Scenario: Privacy page renders page-specific metadata
- **WHEN** the static build outputs `privacy.html` (or `privacy/index.html`)
- **THEN** the HTML `<head>` includes a privacy-specific `<title>`, `<meta name="description">`, `<link rel="canonical" href="https://hush.harishanbalagan.com/privacy">`, and privacy-specific `og:title`, `og:description`, and `og:url`

### Requirement: Static sitemap and robots directives
The website SHALL generate `sitemap.xml` and `robots.txt` compatible with `output: "export"` via `src/app/sitemap.ts` and `src/app/robots.ts` with `export const dynamic = "force-static"`, listing `/`, `/privacy`, `/guides`, and all guide articles while excluding the `noindex` `/get` redirect route.

#### Scenario: Sitemap lists public routes
- **WHEN** `next build` exports static assets
- **THEN** `out/sitemap.xml` includes `https://hush.harishanbalagan.com`, `/privacy`, `/guides`, and all three guide URLs, and does NOT include `/get`

#### Scenario: Robots allows crawling and references sitemap
- **WHEN** `next build` exports static assets
- **THEN** `out/robots.txt` is generated allowing all user agents and referencing `https://hush.harishanbalagan.com/sitemap.xml`

### Requirement: Structured data for Android application
The home page SHALL embed valid `MobileApplication` JSON-LD structured data describing Hush for Android, its author (`Person`: Harish Anbalagan), free pricing (`price: "0"`), Play Store `downloadUrl` / `installUrl` with `referrer=` attribution and no hardcoded `hl=en_IN`, `featureList`, and `inLanguage`.

#### Scenario: JSON-LD script is present on home page
- **WHEN** the home page renders
- **THEN** a `<script type="application/ld+json">` element is present with `@type: "MobileApplication"`, `operatingSystem: "Android"`, `author.name: "Harish Anbalagan"`, and a `downloadUrl` containing `id=com.harishanbalagan.hush` and `referrer=` without `hl=en_IN`

### Requirement: Fast above-the-fold rendering and optimized demo media
The hero `<h1>` and core page content SHALL render immediately in static HTML without inline `opacity: 0` hiding or blur filters so both LCP and non-JS AI/search crawlers receive full content, `Inter` SHALL use `display: "swap"`, and `public/hush-demo.mp4` SHALL be compressed under 2 MB with a lightweight `poster` image and `preload="metadata"`.

#### Scenario: Hero headline paints without delay
- **WHEN** the static build outputs `index.html` and `privacy.html`
- **THEN** the `<h1>` element has no animation delay or blur filter and neither file contains inline `opacity:0` styles hiding content before JavaScript hydration

#### Scenario: Demo video is compressed and has a poster
- **WHEN** `PhoneMockup` renders
- **THEN** `public/hush-demo.mp4` is smaller than 2 MB and the `<video>` element includes `poster="/hush-demo-poster.jpg"`, `preload="metadata"`, and an `aria-label`

### Requirement: Accessible heading hierarchy, contrast, and internal links
The page SHALL maintain sequential heading levels (`h1` followed by `h2` on every route including `/privacy`), hide decorative emoji icons from assistive technology, meet WCAG AA text contrast for `--muted` on `--surface`, use `next/link` for internal routes, and keep support contact email consistent (`harishanbalagandev@gmail.com`).

#### Scenario: Sequential headings and accessible icons
- **WHEN** `Hero` and `PrivacyPolicy` render
- **THEN** `Hero` feature titles use `<h2>`, `PrivacyPolicy` renders an `<h1>Privacy Policy</h1>`, and decorative emoji `<span>` elements have `aria-hidden="true"`

#### Scenario: Footer support email matches privacy policy
- **WHEN** `Footer` renders
- **THEN** the Support link points to `mailto:harishanbalagandev@gmail.com` (not `hello@hush.app`)

#### Scenario: Navbar logo navigates home from any route
- **WHEN** a user clicks the Hush logo in `Navbar` while on `/privacy` or `/guides`
- **THEN** it navigates to `/` via `next/link`
