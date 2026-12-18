/**
 * Google Ads conversion tracking for curogrid.com.
 *
 * Nothing loads and nothing is sent until NEXT_PUBLIC_GOOGLE_ADS_ID is set
 * (in Vercel, then a redeploy: NEXT_PUBLIC_ values are baked in at build).
 * A conversion is only sent when its own label is set too, so each one can
 * be switched on separately. ADS.md says where each value comes from.
 *
 * The conversion that matters most, a clinic actually created, is sent by
 * the app (curogrid-app/src/lib/adsConversion.ts), not from here: the
 * signup happens on app.curogrid.com. The tag here sets Google's click
 * cookie (_gcl_aw) on curogrid.com, which app.curogrid.com can read, so the
 * app's conversion is credited to the ad click that started it.
 *
 * The ones below are the steps on the way there, for the "secondary"
 * conversions in Google Ads: they let the bidding learn before there are
 * enough signups, and show which keywords bring demo requests and calls.
 */

/** "AW-123456789". */
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";

/**
 * Each label is the part after the slash in the conversion's "send_to".
 * Written out one by one: Next only inlines NEXT_PUBLIC_ values that appear
 * literally in the code.
 */
const LABELS = {
  trial_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_TRIAL_CLICK || "",
  demo_request: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_DEMO || "",
  whatsapp: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_WHATSAPP || "",
  call: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_CALL || "",
} as const;

export type AdsConversion = keyof typeof LABELS;

/** The domains a click is followed across, so the app sees the ad click. */
export const LINKED_DOMAINS = ["curogrid.com", "www.curogrid.com", "app.curogrid.com"];

type Gtag = (...args: unknown[]) => void;

/** Fail-safe, like lib/analytics.ts: an ad tag must never break a page. */
export function adsConversion(kind: AdsConversion) {
  const label = LABELS[kind];
  if (!ADS_ID || !label || typeof window === "undefined") return;
  try {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    gtag?.("event", "conversion", { send_to: `${ADS_ID}/${label}` });
  } catch {
    /* swallow */
  }
}
