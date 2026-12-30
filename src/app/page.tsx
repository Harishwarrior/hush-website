import { Announcement } from "@/components/announcement";
import { Background } from "@/components/background";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { PhoneMockup } from "@/components/phone-mockup";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Hush",
  operatingSystem: "Android",
  applicationCategory: "UtilitiesApplication",
  description:
    "Silence the noise, keep what matters. Hush intelligently filters, categorizes, and manages your Android notifications.",
  url: "https://hush.harishanbalagan.com",
  downloadUrl:
    "https://play.google.com/store/apps/details?id=com.harishanbalagan.hush&hl=en_IN",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Home() {
  return (
    <main
      className="min-h-screen w-full flex flex-col items-center relative"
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
      </div>
      <Footer />
    </main>
  );
}
