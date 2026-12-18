import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, SectionHeader } from "@/components/ui/Section";
import { PageHero } from "@/components/PageHero";
import { DemoCta, TrialCta } from "@/components/Cta";
import { PriceCompare } from "@/components/sections/PriceCompare";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { buildMetadata } from "@/lib/seo";
import { SPECIALITIES } from "@/lib/specialities";
import { cn } from "@/lib/cn";
import { whenLine } from "@/content/roadmap";
import {
  COMPARE_ROWS,
  COMPETITOR,
  COMPETITOR_CHECKED,
  ENTRY_SAVING_PERCENT,
  SOURCES,
  TOP_SAVING_PERCENT,
  type Edge,
} from "@/content/compare";
import { PLANS, PLAN_LIMITS, TRIAL_DAYS, TRIAL_PLAN, rupees } from "@/content/pricing";

/**
 * Curogrid beside HealthPlix, for doctors who search for an alternative,
 * and the landing page for the competitor ad group (ADS.md).
 *
 * Every fact about HealthPlix is from its own website, dated, with the
 * pages linked at the foot; the rules are at the top of content/compare.ts.
 * The page says plainly where HealthPlix is ahead. That is what makes the
 * rest of it believable, and a doctor who needs ABDM today should know now,
 * not after a week's trial.
 *
 * HealthPlix is a trademark of its owner, named here only to compare. No
 * logo, no screenshot, no wording that suggests a link between the two.
 */
const [plus, pro] = PLANS;

export const metadata: Metadata = buildMetadata({
  title: `${COMPETITOR} Alternative: Curogrid Compared, Price and Features`,
  description: `Curogrid against ${COMPETITOR}, row by row: ${rupees(plus.annual)} a year against ${rupees(12000)}, every feature in both plans, ${SPECIALITIES.length} speciality editions, and where ${COMPETITOR} is ahead. Checked ${COMPETITOR_CHECKED.text}.`,
  path: "/healthplix-alternative",
});

const EDGE_LABEL: Record<Edge, string> = {
  curogrid: "Curogrid",
  competitor: COMPETITOR,
  even: "Depends on the clinic",
};

const FAQS = [
  {
    q: `Is Curogrid cheaper than ${COMPETITOR}?`,
    a: `Yes. Curogrid ${plus.name} is ${rupees(plus.annual)} a year and ${pro.name} is ${rupees(pro.annual)}, before GST. ${COMPETITOR}'s pricing page listed CMS Pro at ${rupees(12000)} and CMS Elite at ${rupees(18000)} a year, before GST, on ${COMPETITOR_CHECKED.text}. That makes Curogrid ${ENTRY_SAVING_PERCENT}% less at the entry plan and ${TOP_SAVING_PERCENT}% less at the top clinic plan. Curogrid can also be paid monthly, at ${rupees(plus.monthly)} or ${rupees(pro.monthly)}.`,
  },
  {
    q: `Can I move my patients from ${COMPETITOR} to Curogrid?`,
    a: "Yes, if you can export your patient list as an Excel or CSV file. Curogrid imports it: you match the columns, check the result and press Import, and an import can be undone. For anything else, send it to us on WhatsApp and we will tell you what can come across.",
  },
  {
    q: `Does Curogrid have AI like ${COMPETITOR}'s H.A.L.O?`,
    a: "No. Curogrid has no AI scribe and does not suggest doses, diagnoses or drug interactions. It offers medicine names as you type, remembers how your clinic usually gives each medicine, and flags a medicine that matches an allergy recorded for the patient. The dose is the doctor's.",
  },
  {
    q: "Is Curogrid ABDM compliant?",
    a: `Not yet. A patient's ABHA number can be recorded, but Curogrid does not check it with ABDM or share records through it.${whenLine("abdm")} If ABDM matters to your clinic today, ${COMPETITOR} says it is ABDM compliant and Curogrid is not the right choice yet.`,
  },
  {
    q: "Is the price per doctor?",
    a: `No. Curogrid's price is for the whole clinic, however many doctors work there. ${plus.name} has ${PLAN_LIMITS.plus.staff} staff logins and ${pro.name} has ${PLAN_LIMITS.pro.staff}.`,
  },
];

function EdgeTag({ edge }: { edge: Edge }) {
  return (
    <span
      className={cn(
        "inline-block rounded-sm px-2 py-0.5 text-micro font-bold tracking-wider whitespace-nowrap uppercase",
        edge === "curogrid" && "bg-teal-50 text-teal-800",
        edge === "competitor" && "bg-gray-100 text-gray-800",
        edge === "even" && "text-gray-500",
      )}
    >
      {EDGE_LABEL[edge]}
    </span>
  );
}

export default function HealthPlixAlternativePage() {
  const theirs = COMPARE_ROWS.filter((r) => r.edge === "competitor");
  return (
    <>
      <PageHero
        trail={[{ name: `${COMPETITOR} alternative`, path: "/healthplix-alternative" }]}
        title={`Curogrid or ${COMPETITOR}? An honest comparison`}
        lead={`Curogrid costs ${rupees(plus.annual)} a year for the whole clinic, with every feature in both plans and ${TRIAL_DAYS} days free. ${COMPETITOR} is the bigger company, with AI tools and ABDM. Here is the whole picture, row by row, so you can decide which fits your clinic.`}
      >
        <TrialCta placement="compare_hero" tone="dark" />
        <DemoCta placement="compare_hero" tone="dark" />
      </PageHero>

      <Section>
        <Container>
          <SectionHeader
            title={`Curogrid and ${COMPETITOR}, side by side`}
            intro={`${COMPETITOR}'s column is what its own website said on ${COMPETITOR_CHECKED.text}. The last column says which is ahead on that row.`}
          />
          <div className="overflow-x-auto rounded-md border border-gray-200 bg-gray-0">
            <table className="w-full min-w-[720px] border-collapse text-left text-[0.9375rem]">
              <caption className="sr-only">{`Curogrid and ${COMPETITOR} compared`}</caption>
              <thead>
                <tr className="border-b border-gray-300 bg-gray-50">
                  <th scope="col" className="w-[22%] px-5 py-4 font-semibold text-gray-500"><span className="sr-only">Topic</span></th>
                  <th scope="col" className="w-[33%] px-5 py-4 text-h4 text-teal-800">Curogrid</th>
                  <th scope="col" className="w-[33%] px-5 py-4 text-h4 text-gray-900">{COMPETITOR}</th>
                  <th scope="col" className="px-5 py-4 text-small font-semibold text-gray-500">Ahead</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.topic} className="border-b border-gray-100 align-top last:border-0">
                    <th scope="row" className="px-5 py-4 font-semibold text-gray-900">{row.topic}</th>
                    <td className="px-5 py-4 text-gray-800" data-numeric>{row.curogrid}</td>
                    <td className="px-5 py-4 text-gray-800" data-numeric>{row.competitor}</td>
                    <td className="px-5 py-4"><EdgeTag edge={row.edge} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-h2">When Curogrid is the better fit</h2>
              <ul className="mt-6 space-y-4 text-body text-gray-800">
                <li><span className="font-semibold text-gray-900">You run a clinic, not a hospital.</span> Curogrid is built for the OPD day: tokens, the waiting line, visits, bills and stock.</li>
                <li><span className="font-semibold text-gray-900">Your speciality has its own way of working.</span> {SPECIALITIES.length} editions come set up with that speciality&rsquo;s screens, services, starter prices and medicines. <Link href="/specialities" className="font-semibold text-teal-700 underline underline-offset-4">See them</Link>.</li>
                <li><span className="font-semibold text-gray-900">The front desk matters to you.</span> Part payments, UPI, cash and card on one bill, who still owes, stock with expiry, and lab orders tracked to the patient.</li>
                <li><span className="font-semibold text-gray-900">You want to try before you talk to anyone.</span> Sign up yourself, get {TRIAL_DAYS} days of {TRIAL_PLAN} and pay monthly if you like.</li>
                <li><span className="font-semibold text-gray-900">You want one company focused on clinics.</span> Curogrid sells to clinics only, and has no products for pharma companies.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-h2">When {COMPETITOR} may suit you better</h2>
              <p className="mt-4 text-body text-gray-700">We would rather you knew now than after the trial.</p>
              <ul className="mt-6 space-y-4 text-body text-gray-800">
                {theirs.map((row) => (
                  <li key={row.topic}>
                    <span className="font-semibold text-gray-900">{row.topic}.</span> {row.competitor}. Curogrid: {row.curogrid}.
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-body text-gray-700">
                What Curogrid is building, and why some of it takes time, is on the{" "}
                <Link href="/about#not-yet" className="font-semibold text-teal-700 underline underline-offset-4">about page</Link>.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <PriceCompare placement="compare_price" tone="default" onComparePage />

      <FaqSection items={FAQS} title={`Questions about switching from ${COMPETITOR}`} tone="alt" />

      <Section className="py-10 lg:py-12">
        <Container>
          <p className="measure text-small text-gray-600">
            {COMPETITOR} is a trademark of its owner and is named here only to compare. Its facts are from its own
            website, as it read on {COMPETITOR_CHECKED.text}:{" "}
            {SOURCES.map((s, i) => (
              <span key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-4">{s.label}</a>
                {i < SOURCES.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Prices change; if something here is out of date,{" "}
            <Link href="/contact" className="underline underline-offset-4">tell us</Link> and we will correct it.
          </p>
        </Container>
      </Section>

      <CtaBand placement="compare_footer" title="Try Curogrid in your own clinic, free" />
    </>
  );
}
