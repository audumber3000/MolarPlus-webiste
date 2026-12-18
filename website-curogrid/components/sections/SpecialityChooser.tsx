import Link from "next/link";
import { SPECIALITIES } from "@/lib/specialities";
import { getEdition } from "@/lib/editions";
import { SpecialityIllustration } from "@/components/speciality/Illustration";

/**
 * The homepage's way into the ten speciality pages: a card for each, with
 * the speciality's name, one line of what its edition adds, a "View
 * details" button and a drawing in the edition's colour. The last card,
 * dark, opens the side-by-side comparison of every edition.
 *
 * The line under each name is `hook` from lib/specialities, not a count:
 * Curogrid has no per-speciality numbers it can publish.
 */
export function SpecialityChooser() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {SPECIALITIES.map((s) => {
        const word = getEdition(s.key)?.word ?? "general";
        return (
          <li key={s.slug}>
            <Link
              href={`/${s.slug}`}
              className="group relative flex h-full min-h-40 flex-col overflow-hidden rounded-md border border-l-4 border-gray-200 bg-gray-0 p-5 transition-colors duration-150 ease-out hover:border-gray-300 hover:bg-teal-50"
              style={{ borderLeftColor: `var(--edition-${word})` }}
            >
              <span className="relative z-10 block max-w-[58%] text-[1.25rem] leading-tight font-bold text-gray-900">{s.name}</span>
              <span className="relative z-10 mt-1 block max-w-[58%] text-small text-gray-600">{s.hook}</span>
              <span className="relative z-10 mt-auto inline-flex self-start rounded-sm border border-gray-300 bg-gray-0 px-4 py-2 text-small font-semibold text-gray-900 transition-colors duration-150 group-hover:border-teal-700 group-hover:text-teal-800">
                View details
              </span>
              <SpecialityIllustration
                speciality={s.key}
                color={`var(--edition-${word})`}
                className="pointer-events-none absolute -right-3 -bottom-3 size-32 transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
            </Link>
          </li>
        );
      })}
      <li className="sm:col-span-2">
        <Link
          href="/specialities"
          className="group flex h-full min-h-40 flex-col justify-between gap-4 rounded-md bg-teal-900 p-5 text-teal-100 transition-colors duration-150 ease-out hover:bg-teal-950"
        >
          <span>
            <span className="block text-[1.25rem] leading-tight font-bold text-white">Every edition, side by side</span>
            <span className="mt-1 block text-small">The services, medicines, procedures and bookings each speciality gets on day one.</span>
          </span>
          <span className="inline-flex self-start rounded-sm bg-gray-0 px-4 py-2 text-small font-semibold text-teal-900">Compare all ten</span>
        </Link>
      </li>
    </ul>
  );
}
