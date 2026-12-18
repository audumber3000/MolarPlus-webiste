import Image from "next/image";
import type { Shot } from "@/lib/shots";
import { ProductShot } from "./ProductShot";

/**
 * The homepage's hero picture: the web app's screen with the phone app's
 * home screen standing on top of it, bottom right, so a visitor sees at a
 * glance that the same clinic runs on the computer and on the phone.
 *
 * Every size is a share of the web screenshot's width, so the picture is
 * the same composition on a phone and on a desktop, only smaller. The
 * phone hangs below the web screen by a little; the wrapper's bottom
 * margin makes room for it so it never covers the next section.
 */
export function HeroShot({ web, phone }: { web: Shot; phone: Shot }) {
  return (
    <div className="relative mb-[7%] pr-[4%]">
      <ProductShot shot={web} priority sizes="(min-width: 1440px) 1376px, 100vw" />
      <div className="absolute right-0 -bottom-[7%] w-[21%] rounded-[clamp(8px,1.6vw,22px)] bg-gray-900 p-[0.7%] shadow-2xl ring-1 ring-gray-900/10">
        <Image
          src={phone.src}
          alt={phone.alt}
          width={phone.width}
          height={phone.height}
          sizes="(min-width: 1440px) 300px, 22vw"
          loading="eager"
          className="h-auto w-full rounded-[clamp(6px,1.3vw,18px)]"
        />
      </div>
    </div>
  );
}
