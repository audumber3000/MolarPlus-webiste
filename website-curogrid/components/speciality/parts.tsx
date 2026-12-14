import { GST_PERCENT, PLANS, TRIAL_DAYS, TRIAL_PLAN, rupees } from "@/content/pricing";
import type { Speciality } from "@/lib/specialities";
import { PLANNED, plannedFaq } from "@/content/roadmap";

/**
 * Pieces of the speciality page (ShowcasePage), kept apart so they stay small.
 */

/**
 * The questions every doctor asks whatever the speciality: price,
 * reminders, ABDM, offline and language. They are built here, from
 * content/pricing.ts, so a price change never leaves six stale answers
 * in lib/specialities.ts. They join the speciality's own questions in
 * the page's single FAQ block.
 *
 * Checked in the app on 11 October 2026:
 * - reminders: settings/notifyApi.ts (`appointment_reminder`, sent
 *   "Before the appointment"; prescription, bill and receipt messages)
 * - ABHA: patients/components/form/PatientForm.tsx ("Recorded, not yet
 *   checked with ABDM"); ABDM credentials are a phase 2 task in
 *   onboarding/checklist.py
 * - offline: the phone app's AppBanners.tsx ("Nothing can be saved
 *   until the internet is back") and consult/components/visit/VisitForm.tsx
 * - language: neither app has a translation layer; every screen is English
 * The ABDM, offline and language answers come from content/roadmap.ts,
 * with the reason and the date due, so they change in one place.
 */
export function sharedFaqs(s: Speciality) {
  const [plus, pro] = PLANS;
  return [
    {
      q: `How much does ${s.searchTerm} cost in India?`,
      a: `Curogrid ${plus.name} is ${rupees(plus.monthly)} a month and ${pro.name} is ${rupees(pro.monthly)} a month, or ${rupees(plus.annual)} and ${rupees(pro.annual)} for a year. GST of ${GST_PERCENT}% is added. The price is for the whole clinic, not for each doctor, and the ${s.appLabel} setup is included in both plans. Every clinic starts with ${TRIAL_DAYS} days of ${TRIAL_PLAN}, free.`,
    },
    {
      q: "Does Curogrid send appointment reminders on WhatsApp?",
      a: `Yes. Curogrid sends the patient a reminder before the appointment by WhatsApp and email, and can send the prescription, the bill and the receipt the same way. On ${plus.name} the WhatsApp messages go from the Curogrid number. On ${pro.name} they go from your clinic's own number.`,
    },
    plannedFaq("abdm"),
    {
      q: "Does Curogrid work offline or in Hindi?",
      a: `Not yet. ${PLANNED.offline.today} ${PLANNED.languages.today} ${PLANNED.languages.why} Hindi prescriptions are due ${PLANNED.languages.due ?? "later"}; working offline has no date yet.`,
    },
  ];
}

