import type { Metadata } from "next";
import { Background } from "@/components/background";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PrivacyPolicy } from "@/components/privacy-policy";
import { SITE_URL } from "@/lib/play-store";

const title = "Privacy Policy";
const description =
  "Learn how Hush handles Android notification channels on-device, with zero data collection, no ads, no accounts, and optional Crashlytics diagnostics.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/privacy`,
    siteName: "Hush",
    title: `${title} | Hush`,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hush Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Hush`,
    description,
    images: ["/og-image.png"],
  },
};

export default function PrivacyPage() {
  return (
    <main
      className="min-h-screen w-full flex flex-col items-center relative"
      id="home"
    >
      <Navbar />
      <Background />
      <div className="flex flex-col items-center gap-6 pt-28 pb-16 px-4 w-full max-w-6xl">
        <PrivacyPolicy />
      </div>
      <Footer />
    </main>
  );
}
