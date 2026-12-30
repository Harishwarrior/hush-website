# Design

## Context
The site is a static Next.js 16 App Router export (`output: "export"`, `images: { unoptimized: true }`) deployed to GitHub Pages at `https://hush.harishanbalagan.com`. Because there is no server runtime, all redirects, UTM forwarding, structured data, and guide pages must operate cleanly in static HTML + minimal client hydration.

## Decisions

1. **Shared Play Store URL Builder (`src/lib/play-store.ts`) + `<PlayStoreLink>` (`src/components/play-store-link.tsx`)**
   - Centralizes `PLAY_STORE_PACKAGE_ID = "com.harishanbalagan.hush"` and `PLAY_STORE_BASE_URL`.
   - `buildPlayStoreUrl({ campaign, source, medium, content })` constructs `https://play.google.com/store/apps/details?id=com.harishanbalagan.hush&referrer=<encoded>`. Never emits `hl=en_IN`.
   - `<PlayStoreLink>` renders a standard `<a>` with the static fallback `href` in SSR HTML (zero hydration requirement for crawlers/no-JS users), then on mount reads `window.location.search` to forward incoming `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content` into `referrer=` while preserving `utm_content` (or fallback campaign) as the CTA placement identifier.

2. **Eliminate SSR `opacity: 0` Hiding**
   - Remove `motion-provider`'s `MotionContainer` from core content components (`Navbar`, `Announcement`, `Hero`, `PhoneMockup`, `Background`, `PrivacyPolicy`) and replace with lightweight, CSS-only subtle entrance classes or plain HTML that never sets inline `opacity: 0` in static output, honoring `prefers-reduced-motion`.
   - Bonus: this eliminates client-side animation hydration overhead on `/` and `/privacy`, further boosting Lighthouse Performance/TBT/LCP.

3. **Desktop QR Code (`public/hush-play-qr.svg`) & Mobile Sticky CTA (`src/components/sticky-cta.tsx`)**
   - Generate `public/hush-play-qr.svg` via `npx --yes qrcode` (no new runtime dependency in `package.json`) encoding `https://play.google.com/store/apps/details?id=com.harishanbalagan.hush&referrer=utm_source%3Dhush_website%26utm_medium%3Dqr%26utm_campaign%3Ddesktop_qr`.
   - Display beside the Play Store badge on `md+` screens inside a crisp bordered card.
   - `StickyCta` uses `IntersectionObserver` on `#download` to slide in a subtle bottom bar on mobile (`md:hidden`) only once the hero Play Store CTA scrolls out of view.

4. **`/get` Redirect Route (`src/app/get/page.tsx` + `src/components/get-redirect.tsx`)**
   - Static page with `robots: { index: false, follow: false }` and excluded from `sitemap.ts`.
   - Uses `<meta http-equiv="refresh">` fallback AND client-side `window.location.replace(buildPlayStoreUrl(...))` forwarding incoming `utm_*` params for bio/QR/shortlink tracking.

5. **AI-Optimized Content Architecture (`src/components/home-sections.tsx` + `src/lib/guides.ts` + `src/app/guides/**`)**
   - Aligns homepage copy with the live Play Store listing (*Hush - Clean up notifications*, card stack swipe left/right, `Marketing`, `Social`, `Updates`, `Reminders`, `Transactions`, on-device processing, no ads, optional AccessibilityService automation).
   - Uses question-style headings with immediate BLUF answers, semantic `<table>` comparison, numbered steps, and internal links between `/`, `/privacy`, and `/guides/*`.
   - Guide pages are statically generated via `generateStaticParams` in `src/app/guides/[slug]/page.tsx`, emitting unique metadata, canonicals, `openGraph`, `twitter`, `Article` + `BreadcrumbList` JSON-LD, and Play Store CTAs with guide-specific `utm_campaign`.

6. **Canonical & Trailing Slash Consistency**
   - Set `alternates.canonical` on `/` to `"/"` resolved against `metadataBase`, and ensure `sitemap.ts` outputs `https://hush.harishanbalagan.com/` — note Next.js strips trailing slash on `canonical` unless `trailingSlash: true` or full URL `"https://hush.harishanbalagan.com/"` is passed. Using explicit `"https://hush.harishanbalagan.com/"` on `/` (without changing GitHub Pages route paths for `/privacy` or `/guides`) guarantees exact match with `sitemap.xml`!
