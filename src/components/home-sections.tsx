import Link from "next/link";
import { PlayStoreLink } from "@/components/play-store-link";
import { PlayStoreQr } from "@/components/play-store-qr";
import { guides } from "@/lib/guides";

const steps = [
  {
    number: "1",
    title: "Grant Notification Access",
    description:
      "Hush inspects noisy notification channels locally on your device. No sign-up, login, or cloud upload is ever required.",
  },
  {
    number: "2",
    title: "Swipe Through Channel Cards",
    description:
      "Channels appear as a clean card stack sorted into Marketing, Social, Updates, Reminders, and Transactions. Swipe left to silence, right to keep.",
  },
  {
    number: "3",
    title: "Mute Manually or Automate",
    description:
      "Toggle off unwanted channels directly in Settings, or turn on optional AccessibilityService automation to switch them off for you when you start a run.",
  },
];

const categories = [
  {
    name: "Marketing",
    action: "Usually silence",
    description: "Sales, coupons, flash promos, and re-engagement spam.",
  },
  {
    name: "Social",
    action: "Customize",
    description: "Likes, follows, mentions, comments, and group chatter.",
  },
  {
    name: "Updates",
    action: "Review",
    description: "App news, digests, recommendations, and status pings.",
  },
  {
    name: "Reminders",
    action: "Usually keep",
    description: "Calendar alerts, tasks, habits, and scheduled nudges.",
  },
  {
    name: "Transactions",
    action: "Always keep",
    description: "OTPs, bank alerts, payment receipts, and order tracking.",
  },
];

const comparisons = [
  {
    criteria: "Stops promos while keeping OTPs",
    hush: "Yes — per channel",
    muteApp: "No — blocks everything",
    manual: "Yes — per channel",
  },
  {
    criteria: "Time to clean up 50+ apps",
    hush: "A few minutes (card swipe)",
    muteApp: "Fast, but misses urgent alerts",
    manual: "Slow (hundreds of Settings taps)",
  },
  {
    criteria: "Categorizes channels automatically",
    hush: "Yes (5 smart categories)",
    muteApp: "No",
    manual: "No",
  },
  {
    criteria: "Optional toggle automation",
    hush: "Yes (user-initiated)",
    muteApp: "N/A",
    manual: "No",
  },
  {
    criteria: "Privacy & account model",
    hush: "100% on-device, no account, no ads",
    muteApp: "Built into Android",
    manual: "Built into Android",
  },
];

const faqs = [
  {
    question:
      "How do I silence promotional notifications on Android without blocking OTPs or messages?",
    answer:
      "Instead of muting an entire app, disable only its marketing or offers notification channel. Hush groups each app's channels into categories like Marketing and Transactions so you can swipe left on promo spam while keeping OTPs, DMs, and delivery alerts enabled.",
  },
  {
    question: "Is Hush free? Does it show ads or require an account?",
    answer:
      "Yes, Hush is free to download on Google Play with zero ads and no account, login, or email required. An optional one-time purchase via Google Play Billing unlocks unlimited daily channel reviews.",
  },
  {
    question: "Are my notifications uploaded to a server?",
    answer:
      "No. All notification reading, filtering, and categorization happens strictly on your Android device. Notification content, channel names, and your app list are never collected, stored on a server, or shared with third parties.",
  },
  {
    question:
      "Why does Hush ask for Notification Access, and is AccessibilityService required?",
    answer:
      "Notification Access lets Hush identify which app channels are sending alerts on your device. AccessibilityService is completely optional — it is only used if you explicitly start automated toggling to flip selected channel switches inside Android Settings.",
  },
  {
    question: "Which Android versions support notification channels?",
    answer:
      "Android 8.0 (Oreo) and later support per-app notification channels. On devices such as Samsung One UI, you may also enable granular channel controls inside System Settings under Notification categories.",
  },
];

export const HomeSections = () => (
  <div className="w-full max-w-5xl flex flex-col gap-20 mt-12">
    {/* How It Works */}
    <section
      aria-labelledby="how-it-works-heading"
      className="flex flex-col gap-8"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2
          id="how-it-works-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
        >
          How Hush Cleans Up Android Notifications
        </h2>
        <p className="mt-2 text-muted text-base">
          Triage dozens of noisy apps in minutes instead of hunting through
          buried Android Settings menus.
        </p>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {steps.map((step) => (
          <li
            key={step.number}
            className="rounded-2xl border border-foreground/10 bg-surface/60 p-6 flex flex-col gap-3"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-white text-sm font-semibold">
              {step.number}
            </span>
            <h3 className="font-semibold text-foreground">{step.title}</h3>
            <p className="text-sm text-muted leading-relaxed">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>

    {/* Categories */}
    <section
      aria-labelledby="categories-heading"
      className="flex flex-col gap-8"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2
          id="categories-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
        >
          Five Smart Notification Channel Categories
        </h2>
        <p className="mt-2 text-muted text-base">
          Hush automatically sorts Android notification channels so you know
          what to silence and what to keep at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="rounded-2xl border border-foreground/10 bg-white p-4 flex flex-col gap-2"
          >
            <div className="flex flex-col gap-1">
              <h3 className="font-semibold text-foreground">{cat.name}</h3>
              <span className="text-xs font-medium text-muted">
                {cat.action}
              </span>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              {cat.description}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* Comparison Table */}
    <section
      aria-labelledby="comparison-heading"
      className="flex flex-col gap-6"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2
          id="comparison-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
        >
          Hush vs. Muting Apps vs. Manual Android Settings
        </h2>
        <p className="mt-2 text-muted text-base">
          Why per-channel swipe review beats turning off entire apps or tapping
          through Settings one by one.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-foreground/10 bg-white">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-foreground/10 bg-surface/60">
              <th className="py-3.5 px-4 font-semibold text-foreground">
                Criteria
              </th>
              <th className="py-3.5 px-4 font-semibold text-foreground">
                Hush
              </th>
              <th className="py-3.5 px-4 font-semibold text-foreground">
                Mute entire app
              </th>
              <th className="py-3.5 px-4 font-semibold text-foreground">
                Manual Settings
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((row) => (
              <tr
                key={row.criteria}
                className="border-b border-foreground/5 last:border-b-0"
              >
                <td className="py-3.5 px-4 font-medium text-foreground">
                  {row.criteria}
                </td>
                <td className="py-3.5 px-4 text-foreground">{row.hush}</td>
                <td className="py-3.5 px-4 text-muted">{row.muteApp}</td>
                <td className="py-3.5 px-4 text-muted">{row.manual}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    {/* Privacy summary */}
    <section
      aria-labelledby="privacy-summary-heading"
      className="rounded-3xl border border-foreground/10 bg-surface/70 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
    >
      <div className="max-w-2xl flex flex-col gap-2">
        <h2
          id="privacy-summary-heading"
          className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
        >
          Built for Privacy: Your Notifications Never Leave Your Phone
        </h2>
        <p className="text-sm text-muted leading-relaxed">
          All notification channel analysis happens strictly on-device with no
          account, no ads, and zero tracking. Optional AccessibilityService
          automation only runs when you start it, and optional crash diagnostics
          never include notification content or your app list.
        </p>
      </div>
      <Link
        href="/privacy"
        className="shrink-0 rounded-full border border-foreground/15 bg-white px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface transition-colors"
      >
        Read Privacy Policy →
      </Link>
    </section>

    {/* FAQ */}
    <section aria-labelledby="faq-heading" className="flex flex-col gap-6">
      <div className="text-center max-w-2xl mx-auto">
        <h2
          id="faq-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
        >
          Frequently Asked Questions
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {faqs.map((faq) => (
          <div
            key={faq.question}
            className="rounded-2xl border border-foreground/10 bg-white p-5 flex flex-col gap-2"
          >
            <h3 className="font-semibold text-foreground leading-snug">
              {faq.question}
            </h3>
            <p className="text-sm text-muted leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Guides Preview */}
    <section aria-labelledby="guides-heading" className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2
            id="guides-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
          >
            Android Notification Guides
          </h2>
          <p className="mt-1 text-sm text-muted">
            Practical tips to stop spam notifications and understand Android
            permissions.
          </p>
        </div>
        <Link
          href="/guides"
          className="text-sm font-medium text-foreground hover:text-muted transition-colors"
        >
          View all guides →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="rounded-2xl border border-foreground/10 bg-white p-5 flex flex-col gap-2 hover:border-foreground/25 transition-colors"
          >
            <span className="text-xs text-muted">{guide.readTime}</span>
            <h3 className="font-semibold text-foreground leading-snug">
              {guide.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {guide.description}
            </p>
          </Link>
        ))}
      </div>
    </section>

    {/* Bottom CTA */}
    <section
      aria-labelledby="bottom-cta-heading"
      className="rounded-3xl border border-foreground/10 bg-white p-8 sm:p-10 flex flex-col items-center text-center gap-5"
    >
      <h2
        id="bottom-cta-heading"
        className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground max-w-xl"
      >
        Take Back Your Notification Shade
      </h2>
      <p className="text-sm sm:text-base text-muted max-w-lg">
        Download Hush - Clean up notifications free on Google Play. Keep OTPs
        and real conversations, silence promotional clutter.
      </p>
      <div className="flex flex-col md:flex-row items-center justify-center gap-5">
        <PlayStoreLink
          campaign="bottom_cta"
          className="hover:opacity-85 transition-opacity"
          ariaLabel="Download Hush on Google Play"
        >
          {/* biome-ignore lint/performance/noImgElement: static export, next/image optimisation unavailable */}
          <img
            src="/google-play-badge.svg"
            alt="Get it on Google Play"
            width={190}
            height={57}
          />
        </PlayStoreLink>
        <PlayStoreQr size={88} />
      </div>
    </section>
  </div>
);
