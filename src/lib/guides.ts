export interface GuideSection {
  heading: string;
  answer: string;
  bullets?: string[];
  steps?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  campaign: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  summary: string;
  sections: GuideSection[];
}

export const guides: Guide[] = [
  {
    slug: "stop-promotional-notifications-android",
    title:
      "How to Stop Promotional Notifications on Android (Without Blocking OTPs)",
    metaTitle:
      "Stop Promotional Notifications on Android Without Blocking OTPs",
    description:
      "Learn how to silence marketing, offer, and promo alerts from shopping, banking, and food delivery apps on Android while keeping OTPs, orders, and messages.",
    campaign: "guide_stop_promo",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readTime: "4 min read",
    summary:
      "You can stop promotional Android notifications without turning off entire apps by disabling only their marketing or offers notification channels — either manually inside Android Settings or faster via swipe review in Hush.",
    sections: [
      {
        heading: "Why muting an entire app is a mistake",
        answer:
          "Turning off all notifications for a shopping, banking, or delivery app silences urgent alerts alongside ads — meaning you miss OTPs, payment confirmations, and delivery updates.",
        bullets: [
          "Shopping apps mix flash-sale promos with order shipped and refund alerts.",
          "Banking and fintech apps separate transaction alerts from credit-card offers.",
          "Food delivery apps separate live rider tracking from coupon reminders.",
        ],
      },
      {
        heading:
          "Manual method: Disable only marketing channels in Android Settings",
        answer:
          "Android 8.0+ splits every app into separate notification channels so you can mute promotional alerts while keeping critical alerts active.",
        steps: [
          "Press and hold an unwanted promotional notification in your shade.",
          "Tap Settings (or the gear icon) to reveal which notification channel sent it.",
          "Toggle off only that promotional channel (often labeled Offers, Promotions, or Deals).",
          "Keep Transactional, Security, OTP, and Order Update channels enabled.",
        ],
      },
      {
        heading: "Faster method: Clean up every noisy app at once with Hush",
        answer:
          "Manually digging into dozens of apps takes time and misses silent channels you forgot existed. Hush automatically gathers notification channels, labels them into categories like Marketing, Social, Updates, Reminders, and Transactions, and lets you swipe left to silence or right to keep.",
        bullets: [
          "Spots noisy channels without waiting for them to interrupt you again.",
          "Runs 100% locally on your Android phone with no account or ads.",
          "Optional AccessibilityService automation can toggle off selected channels inside Settings automatically when you start it.",
        ],
      },
      {
        heading: "Which notification categories should you keep vs. silence?",
        answer:
          "Silence low-urgency broadcast channels and keep time-sensitive personal or financial alerts enabled.",
        bullets: [
          "Keep: Transactions, OTPs, account security, direct messages, and active reminders.",
          "Silence: Marketing, coupons, re-engagement nudges, streak reminders, and vague 'Discover' updates.",
        ],
      },
    ],
  },
  {
    slug: "android-notification-channels",
    title: "What Are Android Notification Channels and How Do You Manage Them?",
    metaTitle: "Android Notification Channels Explained: How to Manage Them",
    description:
      "A clear guide to Android notification channels (categories) — how they work, where to find them in Settings, and how Hush helps organize them across apps.",
    campaign: "guide_channels",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readTime: "4 min read",
    summary:
      "Android notification channels (also called categories) are per-app switches introduced in Android 8.0 (Oreo) that let you control sound, vibration, and visibility separately for each type of alert an app sends.",
    sections: [
      {
        heading: "How Android notification channels work",
        answer:
          "Instead of one global on/off switch per app, Android requires modern apps to declare distinct channels such as Direct Messages, Group Chats, Order Updates, or Promotions.",
        bullets: [
          "Each channel can be muted, silenced (no sound/pop-up), or turned off completely.",
          "Disabling one channel never affects other channels from the same app.",
          "Some Android skins (such as Samsung One UI) hide granular categories until enabled under Settings → Notifications → Advanced settings → Manage notification categories for each app.",
        ],
      },
      {
        heading: "Common channel types across everyday apps",
        answer:
          "Hush organizes Android notification channels into five clear groups so you can review them quickly.",
        bullets: [
          "Marketing: Promotional offers, discounts, newsletters, and cross-sell nudges.",
          "Social: Likes, comments, follows, mentions, and group activity.",
          "Updates: App news, feature announcements, recommendations, and summaries.",
          "Reminders: Calendar events, to-dos, habits, and cart abandonment alerts.",
          "Transactions: OTPs, bank debits/credits, receipts, and delivery status.",
        ],
      },
      {
        heading: "Why notification channels get messy over time",
        answer:
          "Apps frequently create new channels after updates, and users install dozens of apps per year — quickly accumulating hundreds of individual switches buried three menus deep.",
        bullets: [
          "Reviewing 50+ apps manually in Android Settings requires hundreds of taps.",
          "Some apps use vague names like 'General' or 'Miscellaneous' for promotional spam.",
        ],
      },
      {
        heading: "Review channels as a card stack with Hush",
        answer:
          "Hush turns channel cleanup into a quick swipe session: it groups channels by category, displays them one card at a time, and keeps all analysis strictly on your device.",
      },
    ],
  },
  {
    slug: "notification-access-privacy",
    title:
      "Why Notification Manager Apps Ask for Notification Access (and How Hush Protects Privacy)",
    metaTitle: "Android Notification Access & Accessibility Privacy Explained",
    description:
      "Understand what Android's Notification Access and AccessibilityService permissions can do, why they are needed, and how Hush keeps all data on-device.",
    campaign: "guide_privacy",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readTime: "3 min read",
    summary:
      "Android requires Notification Access to inspect which apps and channels send alerts, and AccessibilityService only if you opt in to automated toggling in Settings. Hush processes everything locally on your phone with zero notification content collected or uploaded.",
    sections: [
      {
        heading: "What does Notification Access actually do?",
        answer:
          "Notification Access is an Android system permission that allows an app to read active notifications and identify the originating app and notification channel.",
        bullets: [
          "Without it, no third-party app can categorize which channels are flooding your shade.",
          "Because Android treats this permission as sensitive, you should only grant it to apps with a clear, transparent on-device privacy model.",
        ],
      },
      {
        heading: "Is AccessibilityService required in Hush?",
        answer:
          "No. AccessibilityService is completely optional in Hush and only runs when you explicitly start automated channel cleanup.",
        bullets: [
          "Android does not allow third-party apps to directly flip another app's channel toggle via a public API.",
          "If you turn on optional automation, Hush uses AccessibilityService solely to navigate to the selected channel switch inside System Settings and toggle it for you.",
          "You can still review and jump directly to each channel manually without enabling AccessibilityService.",
        ],
      },
      {
        heading: "How Hush guarantees on-device privacy",
        answer:
          "Hush is built with a strict local-first architecture: your notifications, channel names, and app list never leave your device.",
        bullets: [
          "No account, no email, no login, and no ads.",
          "Zero usage analytics and no selling or sharing of personal data.",
          "Only optional Crashlytics technical reports exist (never notification content or app lists), and you can disable them in Settings › Send diagnostic reports.",
          "Unlimited reviews are an optional one-time purchase handled directly by Google Play Billing.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
