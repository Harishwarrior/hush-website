import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_URL } from "@/lib/play-store";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hush - Clean Up Android Notifications & Silence Spam",
    template: "%s | Hush",
  },
  description:
    "Silence noisy promotional notifications while keeping OTPs, messages, and reminders. Hush groups Android notification channels into swipeable cards — 100% on-device, no ads, no account.",
  keywords: [
    "Hush",
    "Hush Clean up notifications",
    "Android notification manager",
    "Android notification channels",
    "silence promotional notifications Android",
    "stop spam notifications Android",
    "notification cleaner Android",
    "digital wellbeing",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "Hush",
    title: "Hush - Clean Up Android Notifications & Silence Spam",
    description:
      "Review noisy Android notification channels as swipeable cards. Keep OTPs and important messages, silence marketing spam — 100% on-device with no ads or account.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hush - Clean Up Android Notifications",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hush - Clean Up Android Notifications & Silence Spam",
    description:
      "Review noisy Android notification channels as swipeable cards. Keep OTPs and important messages, silence marketing spam — 100% on-device.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ colorScheme: "light" }}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
