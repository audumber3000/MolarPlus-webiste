import { IPHONE_DUE, whatsappLink } from "@/lib/site";

/**
 * What Curogrid does not do yet: what works today instead, why the rest
 * is not there, and when it is due. Every "not yet" on the site is built
 * from here, so a date is changed in one place and never left stale in
 * an FAQ.
 *
 * `due` is a promise to clinics. The owner set these on 14 December 2026:
 * ABDM, Hindi prescriptions and SMS in January to March 2027, the iPhone
 * app in December 2026. When a date slips, change it here the same day;
 * when a thing ships, delete its row and say what it does in the feature
 * pages instead. `null` means no date has been set, and the site says so.
 *
 * Checked against the app repo (~/Developer/curogrid) on 14 December 2026:
 * - abdm: no domains/abdm; the patient form records an ABHA number marked
 *   "not checked with ABDM" (curogrid-app patients form).
 * - languages: neither app has a translation layer; prints are English.
 * - iphone: not on the App Store (iTunes lookup for com.curogrid.app
 *   returns nothing); the web app works in a phone browser.
 * - sms: the plumbing exists (notification/routes/dispatch.py) but sending
 *   to patients needs DLT registration (settings registry,
 *   comms.sms_sender_id), so reminders go by WhatsApp and email only.
 * - video, offline: nothing in either app.
 * - iso27001: no certificate (content/legal.ts, "What we do not claim").
 */
export type Planned = {
  key: string;
  /** The question a doctor asks, for the FAQ. */
  q: string;
  /** The answer's first words: "Not yet." or "No." */
  first: string;
  /** What a doctor would ask for, in their words. */
  what: string;
  /** What Curogrid does today instead. Opens the answer. */
  today: string;
  /** Why it is not there yet. */
  why: string;
  /** "in December 2026", "between January and March 2027", or null. */
  due: string | null;
};

const ROWS = {
  abdm: {
    key: "abdm",
    q: "Is Curogrid ABDM compliant, and does it support ABHA?",
    first: "Not yet.",
    what: "ABDM and ABHA",
    today: "A patient's 14-digit ABHA number can be recorded on their file, where it is marked as not checked with ABDM.",
    why: "Checking and creating ABHA numbers comes first, then linking records through ABDM. Each step needs approval from the National Health Authority, and we will not call Curogrid ABDM-ready until it has it.",
    due: "between January and March 2027",
  },
  languages: {
    key: "languages",
    q: "Can Curogrid print prescriptions in Hindi?",
    first: "Not yet.",
    what: "Prescriptions in Hindi and other Indian languages",
    today: "The screens and the printed prescription are in English.",
    why: "Printed prescriptions in Hindi come first, then two or three more Indian languages, so the patient can read the advice at home.",
    due: "between January and March 2027",
  },
  iphone: {
    key: "iphone",
    q: "Is there a Curogrid app for iPhone?",
    first: "Not in the App Store yet.",
    what: "The iPhone app",
    today: "The Android app is on Google Play, and on an iPhone Curogrid works in the web browser.",
    why: "The iPhone app is built and is being listed on the App Store.",
    due: IPHONE_DUE,
  },
  sms: {
    key: "sms",
    q: "Does Curogrid send SMS reminders?",
    first: "Not yet.",
    what: "SMS reminders",
    today: "Reminders go to patients by WhatsApp and email.",
    why: "In India, an SMS to a patient needs the sender name and every message registered on DLT, which takes a few weeks.",
    due: "between January and March 2027",
  },
  video: {
    key: "video",
    q: "Does Curogrid do video consultations?",
    first: "No.",
    what: "Video consultations",
    today: "There is no video call inside Curogrid. A consultation done on a video call can be booked and billed like any other.",
    why: "Curogrid is built for the clinic's own day first: the desk, the line, the file and the bill.",
    due: null,
  },
  offline: {
    key: "offline",
    q: "Does Curogrid work without the internet?",
    first: "No.",
    what: "Working without the internet",
    today: "Curogrid needs an internet connection. The phone app tells you when it is offline and saves nothing until the connection is back, and on a computer a visit you are typing is kept on that computer until it can be saved.",
    why: "A clinic's records are kept in one place, so the desk, the doctor's phone and the owner always see the same line and the same bills.",
    due: null,
  },
  iso27001: {
    key: "iso27001",
    q: "Is Curogrid ISO 27001 certified?",
    first: "No.",
    what: "ISO 27001 certification",
    today: "Records are encrypted, kept in Mumbai and backed up every day, and the Security page says exactly what is in place.",
    why: "Curogrid does not hold ISO 27001 or SOC 2, and we will not use those names until an accredited body certifies us.",
    due: null,
  },
} satisfies Record<string, Planned>;

export type PlannedKey = keyof typeof ROWS;
export const PLANNED: Readonly<Record<PlannedKey, Planned>> = ROWS;

/** "It is due between January and March 2027." or "No date has been set yet." */
export function dueLine(key: PlannedKey) {
  const due = PLANNED[key].due;
  return due ? `It is due ${due}.` : "No date has been set yet.";
}

/** The whole answer: today, why, when. */
export function plannedAnswer(key: PlannedKey) {
  const row = PLANNED[key];
  return `${row.today} ${row.why} ${dueLine(key)}`;
}

/** The FAQ entry: "Not yet." then today, why and when. */
export function plannedFaq(key: PlannedKey) {
  return { q: PLANNED[key].q, a: `${PLANNED[key].first} ${plannedAnswer(key)}` };
}

/** A pre-filled WhatsApp message asking to be told when it is ready. */
export function tellMeLink(key: PlannedKey) {
  return whatsappLink(`Hi, please tell me when ${PLANNED[key].what.toLowerCase()} is ready in Curogrid.`);
}

/** The order on /faq's "Not in Curogrid yet" list. */
export const PLANNED_ORDER: ReadonlyArray<PlannedKey> = ["iphone", "abdm", "languages", "sms", "offline", "video", "iso27001"];
