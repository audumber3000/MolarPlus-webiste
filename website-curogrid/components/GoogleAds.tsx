"use client";

import { useEffect } from "react";
import Script from "next/script";
import { ADS_ID, LINKED_DOMAINS, adsConversion } from "@/lib/ads";
import { track } from "@/lib/analytics";

/**
 * The Google Ads tag (gtag.js), for conversion tracking. Renders and loads
 * nothing unless NEXT_PUBLIC_GOOGLE_ADS_ID is set; see lib/ads.ts.
 *
 * - `linker` carries the ad click across to app.curogrid.com on the way to
 *   signup, as well as the shared curogrid.com cookie, so a clinic created
 *   there is credited to the click.
 * - No remarketing audiences: `allow_ad_personalization_signals` is off.
 *   The tag measures what an ad led to; it does not follow a doctor round
 *   the web. content/legal.ts (COOKIES) describes exactly this, so change
 *   the two together.
 *
 * Calls and WhatsApp chats are counted here, by one listener on the page,
 * rather than on each link: there are phone and WhatsApp links in the
 * footer, the contact page, the about page and the buttons, and one place
 * cannot miss a new one. A phone tap also goes to PostHog as mkt_cta_call
 * (the WhatsApp buttons already report mkt_cta_whatsapp themselves).
 */
export function GoogleAds() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) {
        adsConversion("call");
        track("cta_call", { path: window.location.pathname });
      } else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        adsConversion("whatsapp");
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!ADS_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-ads" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${ADS_ID}', {
  allow_ad_personalization_signals: false,
  linker: { domains: ${JSON.stringify(LINKED_DOMAINS)} }
});`}
      </Script>
    </>
  );
}
