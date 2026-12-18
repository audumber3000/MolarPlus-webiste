/**
 * What Curogrid does not do yet, why, and (once the owner sets one) when.
 *
 * Every "not yet" answer on the site reads its reason and its date from
 * here, so a doctor comparing software meets a reason and, where there is
 * one, a quarter, not a bare "no". The list is also shown whole on /about.
 *
 * `target` is a promise to clinics, so only the owner sets it, as a plain
 * quarter such as "January to March 2027". Leave it null until a date has
 * been decided: the page then says no date has been set, which is true.
 * Never fill one in to make the list look better.
 *
 * Reasons checked against the app repo (~/Developer/curogrid) on 17 December 2026:
 * - abdm: docs/architecture/00-CURRENT-STATE.md, no ABDM code yet, and
 *   certification is 5 to 10 months (05-OPEN-DECISIONS.md §16.6).
 * - sms: the SMS sender needs a DLT header registered under Curogrid's name
 *   (05-OPEN-DECISIONS.md, "WhatsApp templates and the SMS sender").
 * - iphone: curogrid-phone-app is one Expo app with an iOS build
 *   (app.json, bundle com.curogrid.app); it is not in the App Store.
 * - languages, offline, video: no translation layer, no offline saving and
 *   no video call exist in the apps (components/speciality/parts.tsx).
 * - hospital: content/pages.ts HOSPITAL_STATUS.
 * - iso27001: no certificate (content/trust.ts).
 */
/**
 * The owner's date for ABDM, Hindi, the iPhone app and SMS, set on
 * 18 December 2026 ("next quarter we are going to put everything").
 * Change it here when it moves; every page that gives a date reads it.
 */
const NEXT_QUARTER = "January to March 2027";

export type NotYet = {
  key: "abdm" | "languages" | "iphone" | "sms" | "offline" | "video" | "iso27001" | "hospital";
  title: string;
  /** What a clinic can do about it today. */
  today: string;
  /** Why it is not there yet. Only what the repo or the owner confirms. */
  why?: string;
  /** "January to March 2027". Owner only; null means no date set. */
  target: string | null;
};

export const NOT_YET: ReadonlyArray<NotYet> = [
  {
    key: "abdm",
    title: "ABDM and ABHA",
    today: "A patient's ABHA number can be recorded on their file, marked as not checked with ABDM.",
    why: "Checking an ABHA number and linking records through ABDM needs certification from the National Health Authority, which takes several months.",
    target: NEXT_QUARTER,
  },
  {
    key: "languages",
    title: "Prescriptions in Hindi",
    today: "The screens and the printed prescription are in English.",
    target: NEXT_QUARTER,
  },
  {
    key: "iphone",
    title: "The iPhone app",
    today: "On an iPhone, Curogrid works in Safari. The Android app is on Google Play.",
    why: "The iPhone app is built from the same code as the Android app and is not in the App Store yet.",
    target: NEXT_QUARTER,
  },
  {
    key: "sms",
    title: "SMS reminders",
    today: "Reminders go by WhatsApp and email.",
    why: "SMS in India needs a sender name registered with the telecom operators (DLT), and Curogrid's is not registered yet.",
    target: NEXT_QUARTER,
  },
  {
    key: "offline",
    title: "Working offline",
    today: "Curogrid needs an internet connection. On a computer, a visit being typed is kept on that computer until it can be saved.",
    target: null,
  },
  {
    key: "video",
    title: "Video consultation",
    today: "A teleconsultation can be recorded and billed as a service. The call itself is made on your phone.",
    target: null,
  },
  {
    key: "hospital",
    title: "Hospital admissions and beds",
    today: "A hospital can run its OPD on Curogrid. Admitting a patient, the bed board and the discharge summary are being built.",
    target: null,
  },
  {
    key: "iso27001",
    title: "ISO 27001 certificate",
    today: "Records are encrypted, hosted in India and backed up daily. The security page says exactly how.",
    target: null,
  },
];

export function notYet(key: NotYet["key"]): NotYet {
  return NOT_YET.find((n) => n.key === key)!;
}

/** " Planned for January to March 2027." or "", for the end of an answer. */
export function whenLine(key: NotYet["key"]): string {
  const target = notYet(key).target;
  return target ? ` Planned for ${target}.` : "";
}

/** ". Planned for January to March 2027" or "", for a table cell. */
export function plannedCell(key: NotYet["key"]): string {
  const target = notYet(key).target;
  return target ? `. Planned for ${target}` : "";
}

/** The reason and the date, for the end of a "not yet" answer. */
export function whyAndWhen(key: NotYet["key"]): string {
  const item = notYet(key);
  return `${item.why ? ` ${item.why}` : ""}${whenLine(key)}`;
}
