import { APP_LINKS } from "@/lib/site";
import { cn } from "@/lib/cn";

/**
 * The stores' own badge artwork, served from /public/badges and never
 * redrawn: Google Play, the App Store, Microsoft and the Mac App Store.
 *
 * Every badge always shows, so a doctor sees every device Curogrid is
 * coming to. A store whose `APP_LINKS` entry is a URL is a link. One that
 * is still `null` is greyed out, marked "Coming soon" and is not a link,
 * because a badge that looks clickable and goes nowhere reads as broken.
 * Launch day for a store is pasting its URL into `APP_LINKS` (lib/site.ts),
 * and nothing else.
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

/** Order on the page: the live ones first, so the working button leads. */
const ORDER: ReadonlyArray<Store> = ["playStore", "appStore", "windows", "mac"];

export function StoreBadge({ store, className }: { store: Store; className?: string }) {
  const href = APP_LINKS[store];
  const { src, name, alt, width, height } = BADGE[store];

  if (!href) {
    return (
      <span className="inline-flex flex-col items-center gap-1" title={`Curogrid on the ${name} is coming soon`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={width} height={height} loading="lazy" className={cn("h-10 w-auto opacity-45 grayscale", className)} />
        <span className="text-micro font-semibold tracking-wide text-current opacity-80">
          <span className="sr-only">{name}: </span>Coming soon
        </span>
      </span>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center self-start transition-opacity duration-150 hover:opacity-85">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className={cn("h-10 w-auto", className)} />
    </a>
  );
}

/** What each store is for, in a doctor's words: "iPhone", not "App Store". */
const DEVICE: Record<Store, string> = { playStore: "Android", appStore: "iPhone", windows: "Windows", mac: "Mac" };

function listWords(words: string[]) {
  return words.length <= 1 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
}

/**
 * `full` (default): every store's badge, the ones not live yet greyed and
 * marked "Coming soon". For the phone section, /mobile-app and the footer.
 *
 * `compact`: for a hero, where "Start free trial" must stay the one thing
 * to press. Only the live badges, then one quiet line naming the rest
 * ("iPhone, Windows and Mac apps coming soon").
 */
export function StoreBadges({ className, variant = "full" }: { className?: string; variant?: "full" | "compact" }) {
  const live = ORDER.filter((store) => APP_LINKS[store]);
  const soon = ORDER.filter((store) => !APP_LINKS[store]);
  if (variant === "compact") {
    return (
      <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}>
        {live.map((store) => (
          <StoreBadge key={store} store={store} />
        ))}
        {soon.length > 0 && (
          <p className="text-small opacity-80">{listWords(soon.map((s) => DEVICE[s]))} apps coming soon</p>
        )}
      </div>
    );
  }
  return (
    <div className={cn("flex flex-wrap items-start gap-2.5", className)}>
      {[...live, ...soon].map((store) => (
        <StoreBadge key={store} store={store} />
      ))}
    </div>
  );
}

/** True once any store listing is live. Pages use it to choose between
 *  "Download" and "Coming to the stores" wording. */
export const ANY_STORE_LIVE = Object.values(APP_LINKS).some(Boolean);
