# Tasks

- [x] 1.1 Create `src/lib/play-store.ts` and `src/components/play-store-link.tsx` with `referrer=` UTM encoding and incoming UTM forwarding (no `hl=en_IN`)
- [x] 1.2 Generate scannable `public/hush-play-qr.svg` and create `src/components/play-store-qr.tsx`
- [x] 1.3 Create `src/components/sticky-cta.tsx` mobile sticky download bar
- [x] 1.4 Create `noindex` `/get` redirect route (`src/app/get/page.tsx`, `src/components/get-redirect.tsx`)
- [x] 2.1 Remove SSR `opacity: 0` `MotionContainer` wrappers across `navbar.tsx`, `announcement.tsx`, `hero.tsx`, `phone-mockup.tsx`, `background.tsx`, and `privacy-policy.tsx` with CSS reduced-motion-safe styling in `globals.css`
- [x] 2.2 Fix footer email (`harishanbalagandev@gmail.com`) in `src/components/footer.tsx` and update `nav-links.ts` to include Guides
- [x] 2.3 Fix `/privacy` (`<h1>`, page-specific `openGraph`/`twitter` metadata, bottom Play Store CTA)
- [x] 3.1 Align hero copy and `src/constants/features.ts` with Play Store listing, add QR card, point announcement CTA to Play Store
- [x] 3.2 Create `src/components/home-sections.tsx` (How It Works, 5 categories, semantic comparison table, privacy summary, BLUF FAQ, guides preview, bottom CTA) and mount on `src/app/page.tsx`
- [x] 3.3 Upgrade JSON-LD on `src/app/page.tsx` to `MobileApplication` with `author`, `featureList`, `installUrl`, `downloadUrl`, `inLanguage`, and `isAccessibleForFree`
- [x] 3.4 Align canonical URL trailing slash in `src/app/layout.tsx` with `src/app/sitemap.ts`
- [x] 4.1 Create `src/lib/guides.ts`, `src/app/guides/page.tsx`, and `src/app/guides/[slug]/page.tsx` with unique metadata, `Article` + `BreadcrumbList` JSON-LD, and tracked Play Store CTAs
- [x] 4.2 Update `src/app/sitemap.ts` to include `/guides` and all three guide pages (excluding `/get`)
- [x] 5.1 Validate OpenSpec change, run `npm run format`, `npm run lint`, and `npm run build`, audit `out/` HTML (word count, `opacity:0`, `<h1>`, canonicals, `sitemap.xml`, JSON-LD, QR code), and archive OpenSpec change
