import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Background } from "@/components/background";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PlayStoreLink } from "@/components/play-store-link";
import { PlayStoreQr } from "@/components/play-store-qr";
import { getGuideBySlug, guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/play-store";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const url = `${SITE_URL}/guides/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      type: "article",
      url,
      siteName: "Hush",
      title: `${guide.metaTitle} | Hush`,
      description: guide.description,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      authors: ["Harish Anbalagan"],
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.metaTitle} | Hush`,
      description: guide.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const url = `${SITE_URL}/guides/${guide.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: url,
    image: `${SITE_URL}/og-image.png`,
    author: {
      "@type": "Person",
      name: "Harish Anbalagan",
    },
    publisher: {
      "@type": "Organization",
      name: "Hush",
      url: `${SITE_URL}/`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: `${SITE_URL}/guides`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.metaTitle,
        item: url,
      },
    ],
  };

  return (
    <main
      className="min-h-screen w-full flex flex-col items-center relative"
      id="home"
    >
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <Background />
      <article className="w-full max-w-3xl pt-28 pb-16 px-4 flex flex-col gap-8">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/guides" className="hover:text-foreground">
                Guides
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground truncate">{guide.metaTitle}</li>
          </ol>
        </nav>

        <header className="flex flex-col gap-4">
          <span className="text-xs font-medium text-muted">
            {guide.readTime} • Updated {guide.updatedAt}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
            {guide.title}
          </h1>
          <p className="rounded-2xl border border-foreground/10 bg-surface/70 p-4 text-sm sm:text-base text-foreground leading-relaxed">
            <strong>Quick answer:</strong> {guide.summary}
          </p>
        </header>

        <div className="flex flex-col gap-8">
          {guide.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {section.answer}
              </p>
              {section.steps && (
                <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-foreground pl-1">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
              {section.bullets && (
                <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted pl-1">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="rounded-3xl border border-foreground/10 bg-white p-6 sm:p-8 flex flex-col items-center text-center gap-4 mt-4">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Clean up notifications faster with Hush
          </h2>
          <p className="text-sm text-muted max-w-lg">
            Review Android notification channels as swipeable cards — free on
            Google Play, no ads, no account, and 100% on-device.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-5">
            <PlayStoreLink
              campaign={guide.campaign}
              className="hover:opacity-85 transition-opacity"
              ariaLabel="Download Hush on Google Play"
            >
              {/* biome-ignore lint/performance/noImgElement: static export, next/image optimisation unavailable */}
              <img
                src="/google-play-badge.svg"
                alt="Get it on Google Play"
                width={185}
                height={55}
              />
            </PlayStoreLink>
            <PlayStoreQr size={84} />
          </div>
        </aside>
      </article>
      <Footer />
    </main>
  );
}
