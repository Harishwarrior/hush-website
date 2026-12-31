import { Announcement } from "@/components/announcement";
import { Background } from "@/components/background";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HomeSections } from "@/components/home-sections";
import { Navbar } from "@/components/navbar";
import { PhoneMockup } from "@/components/phone-mockup";
import { StickyCta } from "@/components/sticky-cta";
import { buildPlayStoreUrl, SITE_URL } from "@/lib/play-store";

const playStoreUrl = buildPlayStoreUrl({ campaign: "structured_data" });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Hush - Clean up notifications",
  alternateName: "Hush",
  operatingSystem: "Android",
  applicationCategory: "UtilitiesApplication",
  inLanguage: "en",
  isAccessibleForFree: true,
  description:
    "Silence noisy promotional notifications while keeping OTPs, messages, and reminders. Hush groups Android notification channels into swipeable cards — 100% on-device with no ads or account.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.png`,
  screenshot: `${SITE_URL}/hush-demo-poster.jpg`,
  installUrl: playStoreUrl,
  downloadUrl: playStoreUrl,
  author: {
    "@type": "Person",
    name: "Harish Anbalagan",
    sameAs: ["https://x.com/theflutterboi", "https://github.com/Harishwarrior"],
  },
  sameAs: [
    "https://play.google.com/store/apps/details?id=com.harishanbalagan.hush",
    "https://github.com/Harishwarrior/hush-website",
    "https://alternativeto.net/software/hush-clean-up-notifications/about/",
  ],
  featureList: [
    "Swipe-based Android notification channel review",
    "Automatic categorization: Marketing, Social, Updates, Reminders, Transactions",
    "100% on-device processing with no account or ads",
    "Optional AccessibilityService automation for channel toggles",
  ],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Home() {
  return (
    <main
      className="min-h-screen w-full flex flex-col items-center relative pb-20 md:pb-0"
      id="home"
    >
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <Background />
      <div className="flex flex-col items-center gap-6 pt-28 pb-16 px-4 w-full max-w-6xl">
        <Announcement />
        <Hero />
        <PhoneMockup />
        <HomeSections />
      </div>
      <Footer />
      <StickyCta />
    </main>
  );
}
