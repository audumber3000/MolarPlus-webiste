import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, SectionHeader } from "@/components/ui/Section";
import { DemoCta, TrialCta } from "@/components/Cta";
import { HeroShot } from "@/components/mockups/HeroShot";
import { PhoneShot } from "@/components/mockups/PhoneShot";
import { HeroPhoto } from "@/components/HeroPhoto";
import { StoreBadges } from "@/components/StoreBadges";
import { AlsoSupported } from "@/components/sections/SpecialityGrid";
import { SpecialityChooser } from "@/components/sections/SpecialityChooser";
import { PainPoints } from "@/components/sections/PainPoints";
import { ScreenGrid } from "@/components/sections/ScreenGrid";
import { TrustBand } from "@/components/sections/TrustBand";
import { TrustMarks } from "@/components/sections/TrustMarks";
import { ClientWall } from "@/components/sections/ClientWall";
import { Testimonials } from "@/components/sections/Proof";
import { PriceCompare } from "@/components/sections/PriceCompare";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { softwareApplicationSchema } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { SHOTS } from "@/lib/shots";
import { SITE } from "@/lib/site";
import { HOME_FAQS } from "@/content/faq";
import { FEATURE_PAGES } from "@/content/features";
import { SPECIALITY_COUNT } from "@/content/pages";
import { PLANS, TRIAL_DAYS, rupees } from "@/content/pricing";

const seo = buildMetadata({
  title: "Curogrid: Clinic Management Software & EMR for India",
  description:
    `The backbone of your clinic and hospital: EMR, tokens, appointments, prescriptions, bills and stock, set up for your speciality. From ${rupees(PLANS[0].monthly)} a month.`,
  path: "/",
});

export const metadata: Metadata = {
  ...seo,
  // Brand first: a search for "curogrid" should find this page, and a new
  // name needs the help (Google otherwise reads it as "Curogram").
  // The layout's title template would append the brand a second time.
  title: { absolute: "Curogrid: Clinic Management Software & EMR for India" },
  // Tells an AI assistant where the whole site is as plain Markdown.
  alternates: { ...seo.alternates, types: { "text/markdown": `${SITE.url}/llms-full.txt` } },
};

/**
 * The homepage tells one story, in this order: pick your kind of clinic,
 * what goes wrong in a clinic's day and what Curogrid does about it, the
 * four screens that run the day, who makes it, the phone, and the price
 * beside a well-known EMR. The proof (numbers, clinics, doctors' words)
 * comes straight after the hero, because an ad visitor decides fast.
 * The long facts (the facts table, the day-one comparison, the full plan
 * cards) live on /about, /specialities and /pricing.
 */
const card = (slug: string) => FEATURE_PAGES.find((f) => f.slug === slug)!;

export default function HomePage() {
  return (
    <>
      <JsonLd data={softwareApplicationSchema()} />

      {/* Hero */}
      <section className="on-dark bg-teal-900 text-teal-100">
        <div className="relative overflow-hidden pt-12 lg:pt-20">
          <HeroPhoto src="/photos/heroes/home.jpg" />
          <Container className="relative">
            <div className="max-w-3xl lg:max-w-[40rem]">
              {/* Hospitals get "OPDs" only below: admissions and beds are not built yet. */}
              {/* One h1, brand first: "Curogrid clinic management software and EMR"
                  reads as the kicker, and tells Google that the word "curogrid" is
                  this site's name and what it is. */}
              <h1 className="text-[2.25rem] leading-[1.08] font-extrabold tracking-tight text-white sm:text-display">
                <span className="mb-3 block text-micro font-bold tracking-wider text-teal-300 uppercase">
                  Curogrid clinic management software and EMR
                </span>
                The backbone of your clinic and hospital
              </h1>
              <p className="measure mt-6 text-body-lg">
                EMR, tokens, appointments, prescriptions, bills and stock in one system, set up for your speciality.
                For clinics and hospital OPDs, on web and phone.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <TrialCta placement="home_hero" tone="dark" />
                <DemoCta placement="home_hero" tone="dark" />
              </div>
              <p className="mt-4 text-small text-teal-200" data-numeric>
                {TRIAL_DAYS}-day free trial, no card needed. Then from {rupees(PLANS[0].monthly)} a month for the whole clinic, before GST.
              </p>
              <StoreBadges className="mt-6" variant="compact" />
            </div>
          </Container>
        </div>
        {/* The screenshot straddles the band's lower edge. */}
        {/* Wider than the text column, so the screen reads at full size. */}
        <div className="mt-12 bg-linear-to-b from-teal-900 from-55% to-gray-0 to-55% lg:mt-16">
          <div className="mx-auto w-full max-w-[1440px] px-3 md:px-6 lg:px-8">
            <HeroShot web={SHOTS.patients} phone={SHOTS.phoneHome} />
          </div>
        </div>
      </section>

      <ClientWall />

      {/* Doctors in their own words, straight after the clinics' logos: the
          proof sits together, before the page asks anything of the reader. */}
      <Testimonials speciality="all" doctorWord="doctors" tone="default" />

      {/* Pick your speciality */}
      <Section tone="alt" id="specialities">
        <Container>
          <SectionHeader
            eyebrow="Ten editions"
            title={`An EMR set up for ${SPECIALITY_COUNT} specialities`}
            intro="Each speciality gets its own services, medicines, tests and procedures on day one, and most add their own tab to the patient's file. Pick yours to see its screens and starter prices."
          />
          <SpecialityChooser />
          <AlsoSupported />
        </Container>
      </Section>

      {/* What goes wrong, and the fix */}
      <Section>
        <Container>
          <SectionHeader
            eyebrow="The busy morning"
            title="What goes wrong in a clinic's day, and what Curogrid does about it"
          />
          <PainPoints />
        </Container>
      </Section>

      {/* The screens */}
      <Section tone="alt">
        <Container>
          <SectionHeader
            eyebrow="The product"
            title="Four screens run the day"
            intro="Real pictures of the software, on a clinic we set up with invented patients."
          />
          <ScreenGrid
            items={[
              { shot: SHOTS.appointments, caption: card("appointments").card, href: "/features/appointments", label: "Appointments" },
              { shot: SHOTS.file, caption: card("patient-records").card, href: "/features/patient-records", label: "Patient files" },
              { shot: SHOTS.billing, caption: card("billing").card, href: "/features/billing", label: "Billing" },
              { shot: SHOTS.dashboard, caption: "The owner's dashboard: today's money, patients seen and what is still owed.", href: "/features", label: "Everything Curogrid does" },
            ]}
          />
        </Container>
      </Section>

      <TrustBand />

      {/* On the phone */}
      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="mb-3 text-small font-bold tracking-wider text-teal-700 uppercase">On the phone</p>
              <h2 className="max-w-[20ch] text-[1.75rem] leading-tight font-bold tracking-tight sm:text-h2">Does Curogrid work on a phone?</h2>
              <p className="measure mt-5 text-body-lg text-gray-700">
                Yes. The doctor calls the next patient from the consulting room and opens the same file the desk sees.
              </p>
              <ul className="mt-6 space-y-3 text-body text-gray-800">
                <li><span className="font-semibold text-gray-900">My line.</span> Tokens in order, each with its wait, and a Call next button.</li>
                <li><span className="font-semibold text-gray-900">Home.</span> Find a patient, give a token or raise a bill in one tap, and see today&rsquo;s bookings, waiting, collected and due.</li>
                <li><span className="font-semibold text-gray-900">Patients and bills.</span> The same files and the same bills as the desk.</li>
              </ul>
              <StoreBadges className="mt-8" />
              <p className="mt-3 text-small text-gray-600">
                <Link href="/mobile-app" className="font-semibold text-teal-700 underline underline-offset-4">More about the phone app</Link>
              </p>
            </div>
            <div className="relative flex justify-center gap-5 sm:gap-8">
              <PhoneShot shot={SHOTS.phoneLine} className="max-w-[240px]" sizes="240px" />
              <PhoneShot shot={SHOTS.phoneHome} className="mt-12 hidden max-w-[240px] sm:block" sizes="240px" />
            </div>
          </div>
        </Container>
      </Section>

      <PriceCompare placement="home_price" />
      <FaqSection items={HOME_FAQS} />
      {/* The privacy promise and the security seals close the page, just above the last ask. */}
      <TrustMarks />
      <CtaBand placement="home_footer" />
    </>
  );
}
