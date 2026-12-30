"use client";

import { useEffect, useState } from "react";
import { PlayStoreLink } from "@/components/play-store-link";

export const StickyCta = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("download");
    if (!target) {
      const onScroll = () => setVisible(window.scrollY > 320);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.1 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-foreground/10 bg-background/95 backdrop-blur-md px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* biome-ignore lint/performance/noImgElement: static export, next/image optimisation unavailable */}
          <img
            src="/hush-logo.svg"
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
            className="shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground leading-tight truncate">
              Hush for Android
            </p>
            <p className="text-xs text-muted leading-tight truncate">
              Free • No account • No ads
            </p>
          </div>
        </div>
        <PlayStoreLink
          campaign="sticky_mobile"
          className="shrink-0 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-white hover:bg-accent-light transition-colors"
        >
          Get on Play
        </PlayStoreLink>
      </div>
    </div>
  );
};
