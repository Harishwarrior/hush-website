# Design

## Context
The site is a static Next.js 16 App Router export (`output: "export"`, `images: { unoptimized: true }`) hosted at `https://hush.harishanbalagan.com`. All interactive components (`Navbar`, `Announcement`, `Hero`, `PhoneMockup`) are client components using `motion-provider` for entrance animations.

## Decisions

1. **Static SEO Routes (`robots.ts` & `sitemap.ts`)**
   - Because `next.config.ts` uses `output: "export"`, Next.js App Router metadata routes require `export const dynamic = "force-static"` so they emit static `out/robots.txt` and `out/sitemap.xml` at build time.
   - `metadataBase` is set to `https://hush.harishanbalagan.com` in `src/app/layout.tsx` so relative canonicals (`/`, `/privacy`) and OG image paths (`/og-image.png`) resolve cleanly.

2. **OG Image (`public/og-image.png`)**
   - Generate a clean `1200x630` branded PNG in `public/og-image.png` using `hush-logo.svg` and Hush branding (via Python/QuickLook or SVG-to-PNG) so social shares and Open Graph tags point to a valid local asset without runtime image generation.

3. **Video Optimization (`public/hush-demo.mp4` + `public/hush-demo-poster.webp`)**
   - Inspect `public/hush-demo.mp4` with `ffprobe`, then re-encode with `ffmpeg` (H.264 `libx264`, `-crf 28`, `-preset slow`, `-movflags +faststart`, scaled to 480px width, no audio `-an` since it is muted) to bring size well under 2 MB while keeping crisp UI legibility.
   - Extract the first frame as `public/hush-demo-poster.webp` (or `.jpg`/`.png` if WebP encoder isn't available, though `ffmpeg` usually has `libwebp` or `png`) and set `poster` + `preload="metadata"` on `<video>`.

4. **LCP & Animation Timing**
   - In `src/components/hero.tsx`, remove `delay: 0.5` and `filterBlurIn` from the `<h1>` (`delay: 0`, `mode: "fadeIn"`, `duration: 0.3` or plain `<h1>`) so the LCP text is immediately visible.
   - Reduce staggered delays on features (`0.1 + i * 0.05`), download CTA (`0.2`), and `PhoneMockup` (`0.25`) instead of `1.5s–2.5s`.

5. **Accessibility & Contrast**
   - Change `--muted` in `src/app/globals.css` from `#6b7280` to `#52525b` (contrast ratio > 6.5:1 on `#ffffff` and > 6.0:1 on `#f5f5f5`).
   - Fix `font-family` in `src/app/globals.css` and add `display: "swap"` on `Inter` in `src/app/layout.tsx`.
   - Change `<h3>` to `<h2>` in `src/components/hero.tsx` and add `aria-hidden="true"` to emoji icons.
   - Replace `<a href="#home">` / `<a href="/privacy">` with `next/link` `<Link>` in `Navbar` and `Footer`.
