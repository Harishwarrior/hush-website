import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/play-store";

const communityLinks = [
  {
    label: "X",
    href: "https://x.com/theflutterboi/status/2138266467502284845",
  },
  {
    label: "AlternativeTo",
    href: "https://alternativeto.net/software/hush-clean-up-notifications/about/",
  },
  {
    label: "Hacker News",
    href: "https://news.ycombinator.com/item?id=51119417",
  },
  {
    label: "r/SideProject",
    href: "https://www.reddit.com/r/SideProject/comments/1yxbo2x/i_built_an_android_app_that_lets_you_swipe_away/",
  },
  {
    label: "r/droidappshowcase",
    href: "https://www.reddit.com/r/droidappshowcase/comments/1yxbpbq/dev_hush_clean_up_android_notification_channels/",
  },
];

export const Footer = () => (
  <footer className="w-full py-10 px-4 text-center text-sm text-muted border-t border-foreground/5">
    <div className="flex flex-col gap-4 max-w-4xl mx-auto">
      <p>© 2026 Hush by Harish Anbalagan. Built for a quieter digital life.</p>
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Link
          href="/guides"
          className="hover:text-foreground transition-colors"
        >
          Guides
        </Link>
        <Link
          href="/privacy"
          className="hover:text-foreground transition-colors"
        >
          Privacy Policy
        </Link>
        <Link href="/get" className="hover:text-foreground transition-colors">
          Google Play
        </Link>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="hover:text-foreground transition-colors"
        >
          Support
        </a>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
        <span className="font-medium text-foreground">Community:</span>
        {communityLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);
