"use client";

import { useEffect, useState } from "react";
import {
  buildPlayStoreUrl,
  buildPlayStoreUrlFromSearch,
} from "@/lib/play-store";

const FALLBACK_URL = buildPlayStoreUrl({
  source: "shortlink",
  medium: "redirect",
  campaign: "get_route",
});

export const GetRedirect = () => {
  const [targetUrl, setTargetUrl] = useState(FALLBACK_URL);

  useEffect(() => {
    const resolved = buildPlayStoreUrlFromSearch(
      "get_route",
      window.location.search,
      { source: "shortlink", medium: "redirect" },
    );
    setTargetUrl(resolved);
    window.location.replace(resolved);
  }, []);

  return (
    <div className="flex flex-col items-center text-center gap-5 max-w-md mx-auto">
      {/* biome-ignore lint/performance/noImgElement: static export, next/image optimisation unavailable */}
      <img src="/hush-logo.svg" alt="Hush" width={56} height={56} />
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Opening Google Play…
      </h1>
      <p className="text-sm text-muted">
        Taking you to Hush - Clean up notifications on Google Play. If you are
        not redirected automatically, tap the button below.
      </p>
      <a
        href={targetUrl}
        rel="noopener noreferrer"
        className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-white hover:bg-accent-light transition-colors"
      >
        Open Hush on Google Play
      </a>
    </div>
  );
};
