import Link from "next/link";
import { Container, Section } from "@/components/ui/Section";
import { TrialCta } from "@/components/Cta";
import { COMPETITOR, COMPETITOR_CHECKED, ENTRY_SAVING_PERCENT, GST_NOTE, PRICE_ROWS, SOURCES } from "@/content/compare";
import { rupees } from "@/content/pricing";
import { cn } from "@/lib/cn";

/**
 * What a year of Curogrid costs beside a well-known clinic EMR, as bars.
 * A doctor who has been quoted ₹18,000 elsewhere otherwise has no way to
 * tell that ₹399 a month is cheap, or that it is cheap because it is sold
 * without a sales team, not because something is missing.
 *
 * The figures and their source are in content/compare.ts. The bars share
 * one scale (the dearest plan is the full width), and the price is printed
 * on each, so the chart never has to be read off an axis.
 */
export function PriceCompare({
  placement,
  tone = "alt",
  onComparePage = false,
}: {
  placement: string;
  tone?: "default" | "alt";
  /** On /healthplix-alternative: name the competitor and drop the link to the page itself. */
  onComparePage?: boolean;
}) {
  const max = Math.max(...PRICE_ROWS.map((r) => r.annual));
  return (
    <Section tone={tone}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="mb-3 text-small font-bold tracking-wider text-teal-700 uppercase">What clinic software costs</p>
            <h2 className="max-w-[20ch] text-[1.75rem] leading-tight font-bold tracking-tight sm:text-h2" data-numeric>
              Your whole clinic, for {ENTRY_SAVING_PERCENT}% less than {onComparePage ? COMPETITOR : "a well-known clinic EMR"}
            </h2>
            <ul className="mt-6 space-y-3 text-body text-gray-800">
              <li><span className="font-semibold text-gray-900">One price for the clinic.</span> Not per doctor.</li>
              <li><span className="font-semibold text-gray-900">Nothing held back.</span> Both plans have every feature; the higher one only lifts the limits.</li>
              <li><span className="font-semibold text-gray-900">Why it costs less.</span> You start it yourself, so there is no sales team in the price.</li>
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <TrialCta placement={placement} />
              {!onComparePage && (
                <Link href="/healthplix-alternative" className="inline-flex min-h-13 items-center px-2 font-semibold text-teal-700 underline underline-offset-4">
                  Full comparison
                </Link>
              )}
            </div>
          </div>

          <figure>
            <table className="w-full border-separate border-spacing-y-3">
              <caption className="sr-only">Price for one year, before GST</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Plan</th>
                  <th scope="col">Price for a year</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_ROWS.map((row) => (
                  <tr key={`${row.product}-${row.plan}`}>
                    <th scope="row" className="w-[9.5rem] pr-4 text-left align-middle font-normal sm:w-44">
                      <span className={cn("block text-[0.9375rem] leading-tight font-semibold", row.ours ? "text-teal-800" : "text-gray-700")}>{row.product}</span>
                      <span className="block text-small text-gray-600">{row.plan}</span>
                    </th>
                    <td className="align-middle">
                      <div
                        className={cn("flex min-h-11 items-center rounded-sm px-3", row.ours ? "bg-teal-600 text-white" : "bg-gray-200 text-gray-900")}
                        style={{ width: `max(6.5rem, ${(row.annual / max) * 100}%)` }}
                      >
                        <span className="text-[0.9375rem] font-bold whitespace-nowrap" data-numeric>
                          {rupees(row.annual)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption className="mt-3 text-small text-gray-600">
              Price for one year. {GST_NOTE} {COMPETITOR} prices from{" "}
              <a href={SOURCES[0].href} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-4">
                its pricing page
              </a>
              , checked {COMPETITOR_CHECKED.text}.
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
