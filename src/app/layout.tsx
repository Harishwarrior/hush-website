import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hush.harishanbalagan.com"),
  title: {
    default: "Hush - Smart Notification Management for Android",
    template: "%s | Hush",
  },
  description:
    "Silence the noise, keep what matters. Hush intelligently filters, categorizes, and manages your Android notifications. Free on Google Play with no account required.",
  keywords: [
    "Hush",
    "Android notification manager",
    "notification filter",
    "smart notifications",
    "silence notifications",
    "digital wellbeing",
    "notification organizer",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://hush.harishanbalagan.com",
    siteName: "Hush",
    title: "Hush - Smart Notification Management for Android",
    description:
      "Silence the noise, keep what matters. Hush intelligently filters, categorizes, and manages your Android notifications.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hush - Smart Notification Management for Android",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hush - Smart Notification Management for Android",
    description:
      "Silence the noise, keep what matters. Hush intelligently filters, categorizes, and manages your Android notifications.",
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
