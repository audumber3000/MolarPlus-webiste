import { APP_LINKS, SIGNUP_URL } from "@/lib/site";
import { cn } from "@/lib/cn";

/**
 * The stores' own badge artwork, served from /public/badges and never
 * redrawn: Google Play, the App Store, Microsoft and the Mac App Store.
 *
 * All four badges always show as live buttons: the owner asked for no
 * "Coming soon" (18 December 2026). A store whose `APP_LINKS` entry is a
 * URL opens that listing. Until then the badge opens the free signup,
 * because Curogrid already runs in the browser on an iPhone, a Mac and a
 * Windows PC, so the button never leads nowhere. Launch day for a store is
 * pasting its URL into `APP_LINKS` (lib/site.ts), and nothing else.
 */
type Store = keyof typeof APP_LINKS;

/** `width` and `height` are each file's own size, so the browser
 *  reserves the space before the image arrives and nothing shifts. */
const BADGE: Record<Store, { src: string; device: string; alt: string; width: number; height: number }> = {
  playStore: { src: "/badges/google-play.svg", device: "Android", alt: "Get Curogrid on Google Play", width: 180, height: 53 },
  appStore: { src: "/badges/app-store.svg", device: "iPhone", alt: "Download Curogrid on the App Store", width: 135, height: 40 },
  windows: { src: "/badges/microsoft.svg", device: "Windows", alt: "Get Curogrid from Microsoft", width: 864, height: 312 },
  mac: { src: "/badges/mac-app-store.svg", device: "Mac", alt: "Download Curogrid on the Mac App Store", width: 156, height: 40 },
};

/** Order on the page: the stores with a listing first. */
const ORDER: ReadonlyArray<Store> = ["playStore", "appStore", "windows", "mac"];

export function StoreBadge({ store, className }: { store: Store; className?: string }) {
  const listing = APP_LINKS[store];
  const { src, device, alt, width, height } = BADGE[store];
  // No listing yet: the same button starts Curogrid in the browser, and says so.
  const href = listing ?? SIGNUP_URL;
  const label = listing ? alt : `Start Curogrid on ${device}, in the browser`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={listing ? undefined : `Curogrid runs in the browser on ${device}. Start free.`}
      className="inline-flex items-center self-start transition-opacity duration-150 hover:opacity-85"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={label} width={width} height={height} loading="lazy" className={cn("h-10 w-auto", className)} />
    </a>
  );
}

/**
 * All four store badges, in one row. `compact` is the hero's tighter
 * spacing, where "Start free trial" must stay the one thing to press.
 */
export function StoreBadges({ className, variant = "full" }: { className?: string; variant?: "full" | "compact" }) {
  const stores = [...ORDER.filter((store) => APP_LINKS[store]), ...ORDER.filter((store) => !APP_LINKS[store])];
  return (
    <div className={cn("flex flex-wrap items-center", variant === "compact" ? "gap-x-3 gap-y-2" : "gap-2.5", className)}>
      {stores.map((store) => (
        <StoreBadge key={store} store={store} />
      ))}
    </div>
  );
}

/** True once any store listing is live. Pages use it to choose between
 *  "Download" and "Coming to the stores" wording. */
export const ANY_STORE_LIVE = Object.values(APP_LINKS).some(Boolean);
