# Proposal

## Why

An audit of `hush.harishanbalagan.com` and its static build (`out/`) revealed concrete gaps holding back organic rankings, AI search citations (Google AI Overviews, ChatGPT Search, Perplexity), and web-to-Play-Store conversions:

- The homepage has only ~82 visible words and does not mirror the Google Play listing (*Hush - Clean up notifications*), missing core entity terms (`notification channels`, `card stack`, `Marketing`, `Social`, `Updates`, `Reminders`, `Transactions`, optional `AccessibilityService`).
- `MotionContainer` renders inline `opacity: 0` on 8 elements on `/` and 3 elements on `/privacy` in the static HTML, hiding content from non-JS crawlers and delaying render.
- The Play Store link hardcodes `&hl=en_IN` globally and lacks a URL-encoded `referrer=` parameter for Play Install Referrer UTM attribution.
- `src/components/footer.tsx` lists `hello@hush.app` instead of `harishanbalagandev@gmail.com`.
- `/privacy` has no `<h1>` and inherits the homepage's `og:title`, `og:description`, and `og:url`.
- There is no desktop QR handoff, no mobile sticky download bar, no `/get` shortlink redirect route, and no long-tail guide content funneling search visitors to Google Play.

## What Changes

- **Play Store Attribution & Funnel:** Add `src/lib/play-store.ts` and `src/components/play-store-link.tsx` removing `&hl=en_IN`, attaching URL-encoded `referrer=` UTM strings, and forwarding incoming `utm_*` query parameters (including AI referrals like `utm_source=chatgpt.com`).
- **Conversion UI:** Add a scannable desktop QR code (`public/hush-play-qr.svg` + `src/components/play-store-qr.tsx`), a mobile sticky bottom CTA (`src/components/sticky-cta.tsx`), direct Play Store CTAs in the announcement bar, bottom of `/`, `/privacy`, and every guide, and a `noindex` `/get` redirect route (`src/app/get/page.tsx`).
- **Bug & SSR Visibility Fixes:** Fix footer support email to `harishanbalagandev@gmail.com`; remove `opacity: 0` SSR hiding across site components; align trailing slash between canonical and sitemap; add `<h1>` and page-specific `openGraph`/`twitter` metadata on `/privacy`; update the `seo-lighthouse` spec poster extension to `.jpg` matching `public/hush-demo-poster.jpg`.
- **AI-Optimized Homepage & Structured Data:** Expand `/` with Play-Store-aligned copy, numbered "How It Works" steps, notification category breakdown, a structured comparison table, a concise privacy/permissions summary, and a visible BLUF FAQ section; upgrade JSON-LD to `MobileApplication` with `author` (`Person`: Harish Anbalagan), `featureList`, `installUrl`, `isAccessibleForFree`, and `inLanguage`.
- **Long-Tail SEO Guides Hub:** Add `/guides` index plus three static guides (`/guides/stop-promotional-notifications-android`, `/guides/android-notification-channels`, `/guides/notification-access-privacy`) with `Article` + `BreadcrumbList` JSON-LD, updated `sitemap.ts`, and navbar/footer links.

## Capabilities

### New Capabilities
- `play-store-funnel`: Play Store URL attribution (`referrer=` UTM forwarding without hardcoded locale), desktop QR handoff, mobile sticky CTA, `noindex` `/get` redirect route, and long-tail `/guides` content hub funneling organic and AI search traffic to `com.harishanbalagan.hush`.

### Modified Capabilities
- `seo-lighthouse`: Update site-wide and `/privacy` metadata rules (Open Graph/Twitter overrides, trailing slash consistency), require visible SSR HTML without inline `opacity: 0` on core content, upgrade home JSON-LD from `SoftwareApplication` to `MobileApplication`, align poster asset reference (`hush-demo-poster.jpg`), and add guide routes to `sitemap.xml`.

## Impact

- `src/lib/play-store.ts`, `src/lib/guides.ts`
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/privacy/page.tsx`, `src/app/sitemap.ts`, `src/app/globals.css`, `src/app/get/page.tsx`
- `src/app/guides/page.tsx`, `src/app/guides/[slug]/page.tsx`
- `src/components/hero.tsx`, `src/components/announcement.tsx`, `src/components/phone-mockup.tsx`, `src/components/navbar.tsx`, `src/components/footer.tsx`, `src/components/background.tsx`, `src/components/privacy-policy.tsx`, `src/components/play-store-link.tsx`, `src/components/play-store-qr.tsx`, `src/components/sticky-cta.tsx`, `src/components/home-sections.tsx`
- `src/constants/features.ts`, `src/constants/nav-links.ts`
- `public/hush-play-qr.svg`
