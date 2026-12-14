import { Container, Section } from "@/components/ui/Section";
import { TrialCta } from "@/components/Cta";
import { MARKET_PRICE, PLANS, TRIAL_DAYS, rupees } from "@/content/pricing";

/**
 * A year of Curogrid beside a year of other clinic software, and why the
 * lower price is not a risk. The other figures are in content/pricing.ts
 * (MARKET_PRICE), with where they come from and when they were read.
 */
export function PriceCompare({ placement, tone = "default" }: { placement: string; tone?: "default" | "alt" | "tint" }) {
  const [plus, pro] = PLANS;
  const rows = [
    { name: `Curogrid ${plus.name}`, price: `${rupees(plus.annual)} a year`, note: `or ${rupees(plus.monthly)} a month`, ours: true },
    { name: `Curogrid ${pro.name}`, price: `${rupees(pro.annual)} a year`, note: `or ${rupees(pro.monthly)} a month`, ours: true },
    { name: "Other clinic software in India", price: `${rupees(MARKET_PRICE.low)} to ${rupees(MARKET_PRICE.high)} a year`, note: "for the entry and the top clinic plan", ours: false },
  ];
  return (
    <Section tone={tone}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-3 text-small font-bold tracking-wider text-teal-700 uppercase">The price</p>
            <h2 className="max-w-[22ch] text-[1.75rem] leading-tight font-bold tracking-tight sm:text-h2" data-numeric>
              A year of Curogrid {plus.name} is {rupees(plus.annual)}. Other clinic software asks {rupees(MARKET_PRICE.low)} or more.
            </h2>
            <p className="measure mt-5 text-body-lg text-gray-700">
              One price for the whole clinic, not for each doctor. Every feature and every speciality setup is in both plans,
              and you start the {TRIAL_DAYS}-day trial yourself, with no sales call.
            </p>
            <h3 className="mt-8 text-h4 text-gray-900">Why can it cost less?</h3>
            <p className="measure mt-2 text-body text-gray-700">
              You sign up and set up the clinic yourself, and your speciality arrives ready, so there is no sales visit to pay for.
              The lower price is not less care with your records: they are kept in Mumbai, encrypted and backed up every day,
              and you can download the whole clinic whenever you want.
            </p>
            <div className="mt-8">
              <TrialCta placement={placement} />
            </div>
          </div>
          <div>
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">A year of Curogrid beside other clinic software in India, before GST</caption>
              <thead>
                <tr className="border-b border-gray-300">
                  <th scope="col" className="py-3 pr-4 text-small font-semibold text-gray-500">Software</th>
                  <th scope="col" className="py-3 text-small font-semibold text-gray-500">For a year, before GST</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name} className="border-b border-gray-200">
                    <th scope="row" className={`py-5 pr-4 align-top text-body ${row.ours ? "font-bold text-gray-900" : "font-medium text-gray-600"}`}>
                      {row.name}
                    </th>
                    <td className="py-5 align-top" data-numeric>
                      <span className={`block text-h4 ${row.ours ? "text-teal-700" : "text-gray-700"}`}>{row.price}</span>
                      <span className="mt-1 block text-small text-gray-500">{row.note}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-small text-gray-500">
              {MARKET_PRICE.source}, checked on <time dateTime={MARKET_PRICE.checked.iso}>{MARKET_PRICE.checked.text}</time>.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
