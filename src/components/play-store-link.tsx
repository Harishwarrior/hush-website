"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  buildPlayStoreUrl,
  buildPlayStoreUrlFromSearch,
} from "@/lib/play-store";

interface PlayStoreLinkProps {
  campaign: string;
  source?: string;
  medium?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export const PlayStoreLink = ({
  campaign,
  source,
  medium,
  className,
  ariaLabel,
  children,
}: PlayStoreLinkProps) => {
  const staticHref = buildPlayStoreUrl({ campaign, source, medium });
  const [href, setHref] = useState(staticHref);

  useEffect(() => {
    if (window.location.search) {
      setHref(
        buildPlayStoreUrlFromSearch(campaign, window.location.search, {
          source,
          medium,
        }),
      );
    }
  }, [campaign, source, medium]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
};
