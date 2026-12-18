import { PLANS, PLAN_LIMITS, TRIAL_DAYS, TRIAL_PLAN, GST_PERCENT, rupees } from "./pricing";
import { SPECIALITIES } from "@/lib/specialities";
import { PHONES } from "@/lib/site";
import { plannedCell } from "./roadmap";

/**
 * Curogrid beside HealthPlix, for /healthplix-alternative and the price
 * block on the home and pricing pages (components/sections/PriceCompare.tsx).
 *
 * The rules for this file, because it makes claims about another company:
 *
 * 1. Every HealthPlix fact is what HealthPlix's own website said on
 *    COMPETITOR_CHECKED, and the page it came from is in SOURCES. Never add
 *    one from memory, a review site or a sales call. If a fact could not be
 *    seen on their site, the cell says "Not stated", never "No".
 * 2. Their claims are reported as their claims ("says it is ABDM
 *    compliant"), not checked or disputed by us.
 * 3. Where they are ahead, the table says so. A comparison that only ever
 *    wins is an advert, and a doctor can tell.
 * 4. Re-check every row before changing COMPETITOR_CHECKED, and at least
 *    every three months while the page is live: their prices change.
 *
 * What was seen on 17 December 2026:
 * - healthplix.com/pricing-1: CMS Pro Rs 12,000/yr and CMS Elite
 *   Rs 18,000/yr, "Prices are excluding 18% GST"; the page's button is
 *   "Contact Sales". Both plans list Tele Consultation, ABDM ("HealthPlix
 *   is ABDM compliant EMR"), billing, patient queue and speciality-specific
 *   OPD EMR. The "Plix AI" rows (Smart Scan, Quick RX, DDI Advanced,
 *   Contraindication, RX Analyzer) and Robin analytics are ticked for Elite
 *   only. Monthly prices are not shown.
 * - healthplix.com (home): "India's Largest Online & Offline EMR",
 *   "Rx in 14 Languages", "ISO 27001:2022 & HIPAA Certified", 15,000+
 *   doctors, 60 million+ patients; products for hospitals (IPD), pharma
 *   (Robin, Darwin) and patients (patient app, ABHA).
 * - healthplix.com/healthplixemr: SPOT mobile EMR on the App Store and
 *   Google Play; a demo sandbox ("It's free, try now").
 * - healthplix.com/halo: H.A.L.O records the consultation, transcribes it
 *   and drafts the summary and prescription into the EMR.
 */
export const COMPETITOR = "HealthPlix";
export const COMPETITOR_CHECKED = { iso: "2026-12-17", text: "17 December 2026" } as const;

export const SOURCES = [
  { label: "HealthPlix pricing", href: "https://www.healthplix.com/pricing-1" },
  { label: "HealthPlix home page", href: "https://www.healthplix.com/" },
  { label: "HealthPlix EMR page", href: "https://www.healthplix.com/healthplixemr" },
  { label: "HealthPlix H.A.L.O", href: "https://www.healthplix.com/halo" },
] as const;

const [plus, pro] = PLANS;

/** Their two clinic plans, per year before GST. */
export const COMPETITOR_PLANS = [
  { name: "CMS Pro", annual: 12000 },
  { name: "CMS Elite", annual: 18000 },
] as const;

/** Rows for the price block, cheapest first. */
export const PRICE_ROWS: ReadonlyArray<{ product: string; plan: string; annual: number; ours: boolean }> = [
  { product: "Curogrid", plan: plus.name, annual: plus.annual, ours: true },
  { product: "Curogrid", plan: pro.name, annual: pro.annual, ours: true },
  { product: COMPETITOR, plan: COMPETITOR_PLANS[0].name, annual: COMPETITOR_PLANS[0].annual, ours: false },
  { product: COMPETITOR, plan: COMPETITOR_PLANS[1].name, annual: COMPETITOR_PLANS[1].annual, ours: false },
];

/** "68%": how much less Curogrid's entry plan costs than theirs, for the year. */
export const ENTRY_SAVING_PERCENT = Math.round((1 - plus.annual / COMPETITOR_PLANS[0].annual) * 100);
export const TOP_SAVING_PERCENT = Math.round((1 - pro.annual / COMPETITOR_PLANS[1].annual) * 100);

export type Edge = "curogrid" | "competitor" | "even";

export type CompareRow = { topic: string; curogrid: string; competitor: string; edge: Edge };

export const COMPARE_ROWS: ReadonlyArray<CompareRow> = [
  {
    topic: "Price for a year, before GST",
    curogrid: `${plus.name} ${rupees(plus.annual)}, ${pro.name} ${rupees(pro.annual)}`,
    competitor: `CMS Pro ${rupees(12000)}, CMS Elite ${rupees(18000)}`,
    edge: "curogrid",
  },
  {
    topic: "Pay by the month",
    curogrid: `Yes: ${rupees(plus.monthly)} or ${rupees(pro.monthly)} a month`,
    competitor: "Not shown on the pricing page",
    edge: "curogrid",
  },
  {
    topic: "Who the price covers",
    curogrid: `The whole clinic, not per doctor (${PLAN_LIMITS.plus.staff} or ${PLAN_LIMITS.pro.staff} staff logins)`,
    competitor: "Not stated on the pricing page",
    edge: "even",
  },
  {
    topic: "What the higher plan adds",
    curogrid: "Limits only (patients, logins, branches). Every feature is in both plans",
    competitor: "The AI tools, Robin analytics and priority support are in Elite only",
    edge: "curogrid",
  },
  {
    topic: "How to start",
    curogrid: `Sign up yourself and get ${TRIAL_DAYS} days of ${TRIAL_PLAN}, free. No sales call`,
    competitor: "Contact Sales, or try a demo sandbox",
    edge: "curogrid",
  },
  {
    topic: "Speciality setup",
    curogrid: `${SPECIALITIES.length} ready editions, each with its own screens, services, prices and medicines`,
    competitor: "Speciality-specific OPD EMR, 16 specialities served",
    edge: "even",
  },
  {
    topic: "Front desk",
    curogrid: "Tokens and a live waiting line, courses of visits booked at once, part payments, UPI, cash and card",
    competitor: "Patient queue management and billing",
    edge: "curogrid",
  },
  {
    topic: "Stock, lab orders, consent forms",
    curogrid: "Stock with batches and expiry, lab orders tracked to the patient, consent signed on screen",
    competitor: "Not featured on the clinic pricing page",
    edge: "curogrid",
  },
  {
    topic: "Clinical AI",
    curogrid: "None. Curogrid does not suggest doses or diagnoses; it flags a medicine that matches a recorded allergy",
    competitor: "AI scribe (H.A.L.O), drug interaction and contraindication checks, Rx analyser (Elite)",
    edge: "competitor",
  },
  {
    topic: "ABDM",
    curogrid: `Not yet. An ABHA number can be recorded but is not checked${plannedCell("abdm")}`,
    competitor: "Says it is ABDM compliant, with an ABHA portal",
    edge: "competitor",
  },
  {
    topic: "Prescription languages",
    curogrid: `English${plannedCell("languages").replace(". Planned", ". Hindi planned")}`,
    competitor: "Says 14 languages",
    edge: "competitor",
  },
  {
    topic: "Video consultation",
    curogrid: "Not built in. Teleconsultation can be billed",
    competitor: "Built in, video or audio",
    edge: "competitor",
  },
  {
    topic: "Offline",
    curogrid: "Needs internet",
    competitor: "Says “Online & Offline EMR”",
    edge: "competitor",
  },
  {
    topic: "Phone app",
    curogrid: `${PHONES}, for the doctor, the desk and the owner${PHONES === "Android" ? plannedCell("iphone").replace(". Planned", ". iPhone planned") : ""}`,
    competitor: "SPOT mobile EMR on Android and iPhone",
    edge: PHONES === "Android" ? "competitor" : "even",
  },
  {
    topic: "Hospitals (admissions, beds)",
    curogrid: "Not yet. OPD only",
    competitor: "IPD product for hospitals",
    edge: "competitor",
  },
  {
    topic: "Security",
    curogrid: "AES-256, database hosted in Mumbai, daily backups, built for the DPDP Act. No ISO certificate yet",
    competitor: "Says ISO 27001:2022 and HIPAA certified, AES-256",
    edge: "competitor",
  },
  {
    topic: "Getting your data out",
    curogrid: "Export buttons, and the whole clinic as one ZIP file",
    competitor: "Not stated",
    edge: "curogrid",
  },
  {
    topic: "Products for pharma companies",
    curogrid: "None. Curogrid only sells to clinics",
    competitor: "Yes: doctor engagement and real-world evidence products for pharma",
    edge: "even",
  },
];

/** The GST note under every price. */
export const GST_NOTE = `Before ${GST_PERCENT}% GST, which both add.`;
