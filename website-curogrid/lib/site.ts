/**
 * Site-wide constants. Nothing else should hardcode a URL, phone
 * number or brand string.
 *
 * Several values here are still to be confirmed before the site goes
 * live. Each is marked TODO (blocks launch). `README.md` lists them.
 */

import { notYet } from "@/content/roadmap";

export const SITE = {
  name: "Curogrid",
  /** Parent company. Curogrid is a Clino Health product, the same
   *  house as MolarPlus and SyrupDesk. */
  parent: "Clino Health",
  parentUrl: "https://clinohealth.com",
  /** The registered company that operates Curogrid and takes the
   *  payments. Same wording as the MolarPlus and Clino Health sites, so
   *  the payment gateway sees one entity across every site. */
  legalName: "Upclick Labs (OPC) Pvt. Ltd.",
  /** Sister product for dental clinics. Curogrid has no dental
   *  template on purpose, so dentists are sent here. */
  dentalUrl: "https://www.molarplus.com",
  /** TODO (blocks launch): confirm the production domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.curogrid.com",
  tagline: "Clinic management software for Indian clinics",
  description:
    "Curogrid is clinic management software for Indian clinics: tokens and the waiting line, appointments, patient files, prescriptions, billing and stock, on the web and on the phone. It sets itself up for your speciality.",
  locale: "en_IN",
  /** Curogrid's number for calls and WhatsApp, confirmed 11 November 2026. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "919594078777",
  phone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+919594078777",
  phoneDisplay: "+91 95940 78777",
  /** Confirmed 11 November 2026. */
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "hello@curogrid.com",
  /** Clino Health HQ. TODO (blocks launch): confirm this is the
   *  address to publish for Curogrid. */
  address: {
    street: "Sky Loft, opposite Golf Course, Shastrinagar, Yerawada",
    city: "Pune",
    state: "Maharashtra",
    postalCode: "411006",
    country: "IN",
  },
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.curogrid.com",
} as const;

/**
 * Public profile URLs. The same list feeds the footer, the contact page
 * and the `sameAs` array in the Organization JSON-LD, which is how a
 * search engine ties the accounts to Curogrid. A wrong URL there is a
 * broken claim, so the list is empty until real profiles exist.
 *
 * Checked 11 November 2026: X, Facebook and Instagram open to Curogrid's
 * profiles. LinkedIn shows a sign-in wall to a logged-out visitor, so its
 * page could not be opened from outside; the URL is the company page's ID.
 */
export type SocialName = "LinkedIn" | "Instagram" | "Facebook" | "X" | "YouTube";
export const SOCIAL: ReadonlyArray<{ name: SocialName; handle: string; href: string }> = [
  { name: "LinkedIn", handle: "Curogrid", href: "https://www.linkedin.com/company/145282727" },
  { name: "Instagram", handle: "@curogrid", href: "https://www.instagram.com/curogrid/" },
  { name: "Facebook", handle: "Curogrid", href: "https://www.facebook.com/people/Curogrid/61595304722286/" },
  { name: "X", handle: "@Curogrid_health", href: "https://x.com/Curogrid_health" },
];

/**
 * When the product facts on the site (services, prices, lists, plans)
 * were last checked against the app. Shown on the speciality and
 * pricing pages. Change it only when you have actually re-checked.
 */
export const FACTS_CHECKED = { iso: "2026-10-11", text: "11 October 2026" } as const;

export const ADDRESS_LINE = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.postalCode}`;

/**
 * Store links for the download badges.
 *
 * `null` means not listed yet: that store's badge still shows, and opens
 * the free signup (Curogrid runs in the browser on every device). Paste the
 * listing's URL here and the badge opens the store instead; for the App
 * Store, every "Android" on the site also becomes "Android and iPhone".
 */
export const APP_LINKS: {
  playStore: string | null;
  appStore: string | null;
  windows: string | null;
  mac: string | null;
} = {
  // Live since November 2026 (ClinoHealth Systems, com.curogrid.app).
  playStore: "https://play.google.com/store/apps/details?id=com.curogrid.app",
  // The owner is sending the App Store and Mac App Store links (18 December 2026).
  appStore: null,
  // Live since December 2026: "Curogrid : Doctor & Clinic Software", sent by the owner 18 December.
  windows: "https://apps.microsoft.com/detail/9nmj2t5p0b65",
  mac: null,
};

/**
 * Which phones the app is on, for every sentence that names them. The
 * iPhone is only named as supported once `APP_LINKS.appStore` is set: a
 * doctor who reads "iPhone" and finds nothing in the App Store has been
 * told something untrue. Pasting the link there updates every page.
 */
export const IPHONE_LIVE = Boolean(APP_LINKS.appStore);
/** "Android and iPhone", or "Android" until the iPhone app is listed. */
export const PHONES = IPHONE_LIVE ? "Android and iPhone" : "Android";
/** Appended where the phones are named: "" once the iPhone app is listed. */
/** The owner's date for the iPhone app, from content/roadmap.ts. */
export const IPHONE_DATE = notYet("iphone").target;
export const IPHONE_SOON = IPHONE_LIVE
  ? ""
  : ` The iPhone app is ${IPHONE_DATE ? `planned for ${IPHONE_DATE}` : "coming soon"}; until then Curogrid works in Safari on an iPhone.`;
/** For short lists such as "Runs on". */
export const PLATFORMS = IPHONE_LIVE
  ? "Web browser, Android, iPhone and Windows"
  : `Web browser, Android and Windows (iPhone app ${IPHONE_DATE ? `planned for ${IPHONE_DATE}` : "coming soon"})`;

export const SIGNUP_URL = `${SITE.appUrl}/signup`;
export const LOGIN_URL = `${SITE.appUrl}/login`;

/** Pre-filled WhatsApp deep link. WhatsApp is how a clinic expects to
 *  reach a vendor, so it is a first-class button. */
export function whatsappLink(message = "Hi, I run a clinic and want to know more about Curogrid.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Header links, after the Specialities menu. */
export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/mobile-app", label: "Mobile app" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
] as const;
