export const PLAY_STORE_PACKAGE_ID = "com.harishanbalagan.hush";
export const PLAY_STORE_BASE_URL = `https://play.google.com/store/apps/details?id=${PLAY_STORE_PACKAGE_ID}`;
export const SUPPORT_EMAIL = "harishanbalagandev@gmail.com";
export const SITE_URL = "https://hush.harishanbalagan.com";

export interface PlayStoreAttribution {
  campaign: string;
  source?: string;
  medium?: string;
  content?: string;
  term?: string;
}

/**
 * Builds a locale-neutral Google Play URL with URL-encoded Install Referrer
 * attribution. Standard top-level utm_* query params are ignored by Google Play.
 */
export function buildPlayStoreUrl({
  campaign,
  source = "hush_website",
  medium = "web",
  content,
  term,
}: PlayStoreAttribution): string {
  const referrerParams = new URLSearchParams();
  referrerParams.set("utm_source", source);
  referrerParams.set("utm_medium", medium);
  referrerParams.set("utm_campaign", campaign);
  if (content) referrerParams.set("utm_content", content);
  if (term) referrerParams.set("utm_term", term);

  return `${PLAY_STORE_BASE_URL}&referrer=${encodeURIComponent(referrerParams.toString())}`;
}

/**
 * Forwards incoming web utm_* parameters (for example from ChatGPT or Perplexity
 * referrals) into the Google Play Install Referrer string while keeping the
 * clicked CTA placement traceable.
 */
export function buildPlayStoreUrlFromSearch(
  fallbackCampaign: string,
  search: string,
  defaults: { source?: string; medium?: string } = {},
): string {
  const incoming = new URLSearchParams(search);
  const source =
    incoming.get("utm_source") || defaults.source || "hush_website";
  const medium = incoming.get("utm_medium") || defaults.medium || "web";
  const incomingCampaign = incoming.get("utm_campaign");
  const campaign = incomingCampaign || fallbackCampaign;
  const content = incomingCampaign
    ? incoming.get("utm_content") || fallbackCampaign
    : incoming.get("utm_content") || undefined;
  const term = incoming.get("utm_term") || undefined;

  return buildPlayStoreUrl({ source, medium, campaign, content, term });
}
