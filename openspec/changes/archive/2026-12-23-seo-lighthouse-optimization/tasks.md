# Tasks

- [x] 1.1 Compress `public/hush-demo.mp4` with `ffmpeg` and generate `public/hush-demo-poster.jpg`
- [x] 1.2 Generate `1200x630` `public/og-image.png` for Open Graph and Twitter previews
- [x] 2.1 Update `src/app/layout.tsx` with `metadataBase`, canonical URL, Open Graph, Twitter cards, and `Inter({ display: "swap" })`
- [x] 2.2 Add page-specific `metadata` and canonical URL to `src/app/privacy/page.tsx`
- [x] 2.3 Add `src/app/robots.ts` and `src/app/sitemap.ts` with `force-static`
- [x] 2.4 Add `SoftwareApplication` JSON-LD structured data to `src/app/page.tsx`
- [x] 3.1 Update `src/app/globals.css` (`--muted: #52525b` for WCAG AA contrast and clean font styling)
- [x] 3.2 Update `src/components/hero.tsx` (remove LCP delay/blur on `<h1>`, reduce animation delays, `h3` -> `h2`, `aria-hidden="true"` on emoji)
- [x] 3.3 Update `src/components/phone-mockup.tsx` (reduce delay, add `poster`, `preload="metadata"`, and `aria-label`)
- [x] 3.4 Update `src/components/navbar.tsx` and `src/components/footer.tsx` to use `next/link` for internal routes
- [x] 4.1 Validate OpenSpec change, run `npm run lint` and `npm run build`, and verify static output (`out/sitemap.xml`, `out/robots.txt`)
