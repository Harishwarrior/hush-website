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
  {
    slug: "samsung-notification-categories-one-ui",
    title: "How to Enable and Manage Notification Categories on Samsung One UI",
    metaTitle: "Enable Notification Categories on Samsung One UI (6/7/8)",
    description:
      "Samsung hides per-app notification categories by default in One UI. Learn how to turn them back on, mute promo alerts, and clean up channels faster with Hush.",
    campaign: "guide_samsung_one_ui",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readTime: "4 min read",
    summary:
      "Samsung One UI hides granular notification channels behind an opt-in toggle. Turn on Manage notification categories for each app under Settings › Notifications › Advanced settings, then disable only marketing categories — or swipe through them faster in Hush.",
    sections: [
      {
        heading:
          "Why notification categories disappear on Samsung Galaxy phones",
        answer:
          "Starting with One UI 6.1, Samsung switched off the 'Notification categories' menu inside individual app notification settings by default, making it look like apps only have one all-or-nothing toggle.",
        bullets: [
          "The underlying Android notification channels still exist — Samsung simply hides the switches.",
          "Re-enabling the setting restores per-channel controls for shopping, banking, and delivery apps immediately.",
        ],
      },
      {
        heading: "Step-by-step: Turn notification categories back on",
        answer:
          "Follow these four steps once on your Galaxy phone to unlock granular channel toggles across every app.",
        steps: [
          "Open Settings on your Samsung Galaxy phone.",
          "Go to Notifications › Advanced settings.",
          "Toggle on Manage notification categories for each app.",
          "Open any noisy app's App info › Notifications › Notification categories to mute only Promotions or Offers.",
        ],
      },
      {
        heading: "Clean up Samsung channels faster with Hush",
        answer:
          "Even after unlocking categories, flipping switches across 50+ Galaxy apps takes hundreds of taps. Hush groups channels into Marketing, Social, Updates, Reminders, and Transactions as a swipeable card stack — and includes Samsung SeslSwitchBar automation support when you opt in.",
        bullets: [
          "Swipe left to silence marketing alerts while keeping OTPs, banking, and chat notifications intact.",
          "All processing stays on-device with no account, no ads, and no analytics.",
        ],
      },
    ],
  },
  {
    slug: "oneplus-oxygenos-notification-channels",
    title: "How to Stop Promotional Notifications on OnePlus (OxygenOS)",
    metaTitle: "Stop Promotional Notifications on OnePlus OxygenOS",
    description:
      "Silence shopping, delivery, and system promo alerts on OnePlus OxygenOS without muting OTPs or calls — using notification channels and Hush.",
    campaign: "guide_oneplus_oxygenos",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readTime: "3 min read",
    summary:
      "On OnePlus phones running OxygenOS, stop promotional alerts by disabling individual marketing notification channels inside App info › Notifications, and avoid silencing entire apps so OTPs and delivery updates keep coming through.",
    sections: [
      {
        heading: "Where OnePlus notification channels live in OxygenOS",
        answer:
          "OxygenOS exposes Android's per-app notification channels inside each app's notification settings, alongside system promo toggles in apps like App Market or Theme Store.",
        steps: [
          "Long-press an annoying promotional notification in the OxygenOS shade.",
          "Tap More settings (or Turn off notifications › select only the highlighted channel).",
          "Switch off only promotional, deals, or recommendation channels — leave OTP, Security, and Messages enabled.",
          "For OnePlus system apps, review their separate notification categories or mute non-critical channels.",
        ],
      },
      {
        heading: "What about locked channels OxygenOS won't turn off?",
        answer:
          "Certain system or mandatory service channels are locked by Android or OxygenOS so they cannot be disabled via a toggle. Hush detects locked channels during cleanup and separates them cleanly instead of miscounting them as silenced.",
      },
      {
        heading: "Triage all OnePlus channels in one swipe session",
        answer:
          "Hush gathers channels locally, sorts them into Marketing, Social, Updates, Reminders, and Transactions, and lets you swipe left to silence clutter across dozens of apps — with dedicated OnePlus OxygenOS automation fixes built in.",
      },
    ],
  },
  {
    slug: "hush-vs-buzzkill",
    title: "Hush vs. BuzzKill: Which Android Notification App Should You Use?",
    metaTitle: "Hush vs BuzzKill for Android Notifications (2026)",
    description:
      "An honest comparison of Hush and BuzzKill: rule-based notification automation vs. fast swipe-based notification channel cleanup on Android.",
    campaign: "guide_hush_vs_buzzkill",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readTime: "4 min read",
    summary:
      "Choose BuzzKill if you want a deep custom rules engine (cooldowns, auto-reply, regex filters, batch summaries). Choose Hush if you just want a fast, 2-minute swipe cleanup that turns off noisy promotional notification channels at the source with zero rule writing.",
    sections: [
      {
        heading: "The core difference: Rule engine vs. source-level cleanup",
        answer:
          "BuzzKill intercepts notifications as they arrive and applies custom if-then rules. Hush helps you clean up Android's native notification channel switches once, so promotional spam stops firing at the OS level.",
        bullets: [
          "BuzzKill excels at ongoing power-user automation (e.g., 'only vibrate once per minute in group chats', 'batch non-urgent alerts hourly').",
          "Hush excels at fast initial decluttering: review every noisy channel as a card stack, keep OTPs and DMs, and mute marketing channels permanently.",
          "Many users even pair them — use Hush once to kill promo spam at the channel level, then use rules only for nuanced chat behavior.",
        ],
      },
      {
        heading: "Privacy and pricing comparison",
        answer:
          "Both apps respect Android user privacy and avoid ad-supported tracking models, while offering simple one-time pricing instead of recurring subscriptions.",
        bullets: [
          "Hush: Free to download with 3 channel reviews per day; optional one-time purchase via Google Play Billing for unlimited reviews. 100% on-device, no ads, no account.",
          "BuzzKill: Paid upfront one-time app on Google Play focused on privacy-friendly local rules.",
        ],
      },
      {
        heading: "Which one should you pick?",
        answer:
          "Pick Hush if you open your phone to dozens of promo alerts every day and want them permanently muted in minutes without learning a rule builder. Pick BuzzKill if you already love tweaking custom conditional rules, cooldown timers, and custom notification actions.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
