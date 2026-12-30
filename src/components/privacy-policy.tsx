import { PlayStoreLink } from "@/components/play-store-link";
import { SUPPORT_EMAIL } from "@/lib/play-store";

const policies = [
  {
    title: "Notifications Stay on Your Phone",
    description:
      "Hush reads your notifications on your device only. Notification content, channel names and your app list are never collected, stored on a server, or sent anywhere. No usage analytics.",
  },
  {
    title: "Local Processing Only",
    description:
      "All notification filtering and categorization happens on-device. Your notifications never leave your phone.",
  },
  {
    title: "No Account Required",
    description:
      "Hush works out of the box — no sign-up, no login, no email. There is nothing to link back to you.",
  },
  {
    title: "Minimal Permissions",
    description:
      "Hush needs notification access to group your notifications by channel. Channel automation through the accessibility service is optional and only runs when you start it. No contacts, no location, no storage.",
  },
  {
    title: "One-Time Purchase via Google Play",
    description:
      "Unlimited reviews are an optional one-time purchase handled entirely by Google Play Billing. Hush never sees your payment details, and ownership is checked with Google Play on your device.",
  },
  {
    title: "Stored Only on Your Device",
    description:
      "Your preferences, today's free review count and whether you've unlocked unlimited reviews are saved locally on your phone. Notification content is never saved.",
  },
  {
    title: "Optional Diagnostic Reports",
    description:
      "If Hush crashes or channel automation fails, it sends a report to Firebase Crashlytics: device model, Android version and technical details of the Settings screen. Never notification content or your apps. Turn it off in Settings › Send diagnostic reports.",
  },
  {
    title: "No Third-Party Sharing",
    description:
      "We do not share, sell, or provide any user information to third parties. Hush uses two Google services: Google Play Billing for the optional purchase, and Firebase Crashlytics for diagnostic reports.",
  },
  {
    title: "Open & Transparent",
    description: `Have questions about our privacy practices? Email ${SUPPORT_EMAIL}. We believe in full transparency.`,
  },
];

export const PrivacyPolicy = () => (
  <section id="privacy" className="w-full max-w-4xl mx-auto py-12 px-4">
    <div className="flex flex-col gap-10">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-3 text-muted text-base max-w-xl mx-auto">
          Your privacy is not just a feature — it is the foundation Hush is
          built on.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {policies.map((policy) => (
          <div
            key={policy.title}
            className="rounded-2xl border border-foreground/10 bg-surface/60 p-5"
          >
            <h2 className="font-semibold text-foreground mb-1">
              {policy.title}
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              {policy.description}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-foreground/10 bg-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Ready to silence noisy channels privately?
          </h2>
          <p className="text-sm text-muted mt-1">
            Free on Android. No account, no ads, and all notification processing
            stays on your device.
          </p>
        </div>
        <PlayStoreLink
          campaign="privacy_cta"
          className="shrink-0 hover:opacity-85 transition-opacity"
        >
          {/* biome-ignore lint/performance/noImgElement: static export, next/image optimisation unavailable */}
          <img
            src="/google-play-badge.svg"
            alt="Get Hush on Google Play"
            width={168}
            height={50}
          />
        </PlayStoreLink>
      </div>

      <p className="text-xs text-muted text-center">
        Last updated: October 2026. This policy applies to the Hush Android
        application (com.harishanbalagan.hush) by Harish Anbalagan.
      </p>
    </div>
  </section>
);
