"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ButtonLink } from "./ui/Button";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SIGNUP_URL, whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/**
 * "Start free trial" and WhatsApp, pinned to the bottom of a phone screen.
 *
 * Most search-ad clicks in India come from a phone, and on a phone the
 * hero's buttons are gone after the first swipe. The bar appears once the
 * visitor has scrolled past most of the first screen, so it never covers
 * the hero's own buttons, and it is not shown on a computer (lg and up),
 * where the header keeps "Start free trial" in view.
 *
 * Left out where it would get in the way: the pages that are themselves a
 * form (book a demo, contact) and the legal pages.
 */
const HIDDEN_ON = ["/book-demo", "/contact", "/privacy", "/terms", "/cookies-policy", "/refund-policy", "/delete-account"];

export function MobileCtaBar() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDDEN_ON.includes(pathname)) return null;

  return (
    <>
      {/* Room at the end of the page, so the bar never covers the footer's last line. */}
      <div aria-hidden="true" className="h-[4.75rem] bg-teal-950 lg:hidden" />
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-gray-0/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden",
          "transition-transform duration-200 ease-out motion-reduce:transition-none",
          shown ? "translate-y-0" : "pointer-events-none translate-y-full",
        )}
        aria-hidden={!shown}
      >
        <div className="mx-auto flex max-w-md gap-3">
          <ButtonLink
            href={SIGNUP_URL}
            size="md"
            className="flex-1"
            tabIndex={shown ? undefined : -1}
            onClick={() => track("cta_start_trial", { placement: "mobile_bar" })}
          >
            Start free trial
          </ButtonLink>
          <ButtonLink
            href={whatsappLink()}
            size="md"
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ask on WhatsApp"
            tabIndex={shown ? undefined : -1}
            onClick={() => track("cta_whatsapp", { placement: "mobile_bar" })}
          >
            <WhatsAppIcon />
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
