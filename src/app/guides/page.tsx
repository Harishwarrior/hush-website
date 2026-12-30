import type { Metadata } from "next";
import Link from "next/link";
import { Background } from "@/components/background";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PlayStoreLink } from "@/components/play-store-link";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/play-store";

const title = "Android Notification Guides";
const description =
  "Guides on silencing promotional notifications, managing Android notification channels, and understanding Notification Access privacy.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/guides`,
    siteName: "Hush",
    title: `${title} | Hush`,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hush Android Notification Guides",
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

export default function GuidesIndexPage() {
  return (
    <main
      className="min-h-screen w-full flex flex-col items-center relative"
      id="home"
    >
      <Navbar />
      <Background />
      <div className="flex flex-col items-center gap-10 pt-28 pb-16 px-4 w-full max-w-4xl">
        <header className="text-center max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Android Notification Guides
          </h1>
          <p className="mt-3 text-base text-muted">
            Practical answers on stopping promotional spam, managing Android
            notification channels, and keeping your device private.
          </p>
        </header>

        <div className="w-full grid grid-cols-1 gap-5">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="rounded-2xl border border-foreground/10 bg-white p-6 flex flex-col gap-2 hover:border-foreground/25 transition-colors"
            >
              <span className="text-xs text-muted">{guide.readTime}</span>
              <h2 className="text-xl font-semibold text-foreground">
                {guide.title}
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                {guide.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="w-full rounded-2xl border border-foreground/10 bg-surface/70 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Prefer cleaning up channels in minutes?
            </h2>
            <p className="text-sm text-muted mt-1">
              Get Hush free on Google Play — no ads, no account, 100% on-device.
            </p>
          </div>
          <PlayStoreLink
            campaign="guides_index_cta"
            className="shrink-0 hover:opacity-85 transition-opacity"
          >
            {/* biome-ignore lint/performance/noImgElement: static export, next/image optimisation unavailable */}
            <img
              src="/google-play-badge.svg"
              alt="Get Hush on Google Play"
              width={168}
              height={50}
            />
          </PlayStoreLink>
        </div>
      </div>
      <Footer />
    </main>
  );
}
