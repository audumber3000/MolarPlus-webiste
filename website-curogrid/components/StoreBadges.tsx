import { APP_LINKS } from "@/lib/site";
import { cn } from "@/lib/cn";

/**
 * The stores' own badge artwork, served from /public/badges and never
 * redrawn: Google Play, the App Store, Microsoft and the Mac App Store.
 *
 * Only live stores show, each as a real download link. The owner asked
 * for no "Coming soon" badges (18 December 2026), and a badge for a store
 * with no listing would send a doctor to nothing, so a store whose
 * `APP_LINKS` entry is still `null` is simply not shown. Launch day for a
 * store is pasting its URL into `APP_LINKS` (lib/site.ts), and nothing else.
 */
type Store = keyof typeof APP_LINKS;

/** `width` and `height` are each file's own size, so the browser
 *  reserves the space before the image arrives and nothing shifts. */
const BADGE: Record<Store, { src: string; name: string; alt: string; width: number; height: number }> = {
  playStore: { src: "/badges/google-play.svg", name: "Google Play", alt: "Get Curogrid on Google Play", width: 180, height: 53 },
  appStore: { src: "/badges/app-store.svg", name: "App Store", alt: "Download Curogrid on the App Store", width: 135, height: 40 },
  windows: { src: "/badges/microsoft.svg", name: "Microsoft Store", alt: "Get Curogrid from Microsoft", width: 864, height: 312 },
  mac: { src: "/badges/mac-app-store.svg", name: "Mac App Store", alt: "Download Curogrid on the Mac App Store", width: 156, height: 40 },
};

/** Order on the page. */
const ORDER: ReadonlyArray<Store> = ["playStore", "appStore", "windows", "mac"];

export function StoreBadge({ store, className }: { store: Store; className?: string }) {
  const href = APP_LINKS[store];
  const { src, alt, width, height } = BADGE[store];

  if (!href) return null;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center self-start transition-opacity duration-150 hover:opacity-85">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className={cn("h-10 w-auto", className)} />
    </a>
  );
}

/**
 * Every live store's badge, in one row. `compact` is the hero's tighter
 * spacing, where "Start free trial" must stay the one thing to press.
 */
export function StoreBadges({ className, variant = "full" }: { className?: string; variant?: "full" | "compact" }) {
  const live = ORDER.filter((store) => APP_LINKS[store]);
  if (live.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap items-center", variant === "compact" ? "gap-x-4 gap-y-2" : "gap-2.5", className)}>
      {live.map((store) => (
        <StoreBadge key={store} store={store} />
      ))}
    </div>
  );
}

/** True once any store listing is live. Pages use it to choose between
 *  "Download" and "Coming to the stores" wording. */
export const ANY_STORE_LIVE = Object.values(APP_LINKS).some(Boolean);
