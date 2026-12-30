import type { Metadata } from "next";
import { Background } from "@/components/background";
import { Footer } from "@/components/footer";
import { GetRedirect } from "@/components/get-redirect";
import { Navbar } from "@/components/navbar";
import { buildPlayStoreUrl } from "@/lib/play-store";

const REDIRECT_URL = buildPlayStoreUrl({
  source: "shortlink",
  medium: "redirect",
  campaign: "get_route",
});

export const metadata: Metadata = {
  title: "Get Hush on Google Play",
  description: "Redirecting to Hush - Clean up notifications on Google Play.",
  alternates: {
    canonical: null,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function GetPage() {
  return (
    <main
      className="min-h-screen w-full flex flex-col items-center justify-center relative px-4"
      id="home"
    >
      <meta httpEquiv="refresh" content={`0;url=${REDIRECT_URL}`} />
      <Navbar />
      <Background />
      <div className="pt-24 pb-16">
        <GetRedirect />
      </div>
      <Footer />
    </main>
  );
}
