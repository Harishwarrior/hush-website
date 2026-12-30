import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/play-store";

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
    </div>
  </footer>
);
