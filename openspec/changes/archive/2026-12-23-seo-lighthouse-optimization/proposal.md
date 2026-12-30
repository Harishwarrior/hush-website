# Proposal

## Why

The Hush marketing website (`https://hush.harishanbalagan.com`) currently lacks essential SEO metadata (canonical URLs, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`, and structured data) and has Lighthouse Performance and Accessibility bottlenecks—specifically `0.5s–2.5s` above-the-fold animation delays on the LCP `<h1>` and hero content, an uncompressed `9.1 MB` demo video (`public/hush-demo.mp4`), skipped heading levels (`h1` to `h3`), and low-contrast `--muted` text on `--surface`.

## What Changes

- Add complete SEO metadata in `src/app/layout.tsx` (`metadataBase`, canonical URL, keywords, Open Graph, Twitter cards) and page-specific metadata in `src/app/privacy/page.tsx`.
- Generate static `sitemap.xml` (`src/app/sitemap.ts`) and `robots.txt` (`src/app/robots.ts`) compatible with Next.js `output: "export"`, plus a `1200x630` Open Graph image (`public/og-image.png`).
- Add `SoftwareApplication` JSON-LD structured data on the home page (`src/app/page.tsx`).
- Fix internal navigation links (`next/link` in `src/components/navbar.tsx` and `src/components/footer.tsx`, changing logo `href="#home"` to `"/"`).
- Improve Lighthouse Performance: remove entrance delay and blur on the LCP `<h1>` and reduce hero/mockup animation delays; compress `public/hush-demo.mp4` and add a lightweight `poster` image (`public/hush-demo-poster.webp`) with `preload="metadata"`; configure `display: "swap"` on `Inter` and clean up `src/app/globals.css` font variables.
- Improve Lighthouse Accessibility: fix skipped heading hierarchy (`h3` -> `h2` in `src/components/hero.tsx`), mark decorative feature icons `aria-hidden="true"`, add `aria-label` on `<video>`, and darken `--muted` in `src/app/globals.css` for WCAG AA contrast.

## Capabilities

### New Capabilities
- `seo-lighthouse`: Search engine discoverability (metadata, canonicals, sitemap, robots, JSON-LD, OG image) and Lighthouse performance/accessibility compliance for the static Hush marketing site.

### Modified Capabilities

## Impact

- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/privacy/page.tsx`, `src/app/globals.css`
- `src/app/sitemap.ts`, `src/app/robots.ts`
- `src/components/hero.tsx`, `src/components/navbar.tsx`, `src/components/footer.tsx`, `src/components/phone-mockup.tsx`
- `public/hush-demo.mp4`, `public/hush-demo-poster.webp`, `public/og-image.png`
