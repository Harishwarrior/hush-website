import { PlayStoreLink } from "@/components/play-store-link";

export const Announcement = () => (
  <div className="flex justify-center">
    <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full border border-foreground/10 bg-surface/70 backdrop-blur-sm">
      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-foreground text-white">
        Free
      </span>
      <span className="text-sm text-muted">
        Clean up Android notification channels in minutes.
      </span>
      <PlayStoreLink
        campaign="announcement_bar"
        className="text-sm font-medium text-foreground hover:text-muted transition-colors duration-200"
      >
        Get on Play →
      </PlayStoreLink>
    </div>
  </div>
);
