import type { LegalSection } from "@/components/LegalDoc";
import { ADDRESS_LINE, SITE } from "@/lib/site";
import { ADS_ID } from "@/lib/ads";
import { PLANS, TRIAL_DAYS, TRIAL_PLAN, rupees } from "./pricing";

/**
 * The legal pages.
 *
 * READ THIS BEFORE EDITING OR LAUNCHING.
 *
 * These are a careful first draft written from what the product
 * verifiably does. They have NOT been reviewed by a lawyer, and they
 * must be before the site takes a paying customer. Until then the four
 * pages are `noindex` (see each page file).
 *
 * What still blocks a review, and is deliberately left general here
 * rather than guessed:
 *
 * 1. The contracting entity is SITE.legalName (Upclick Labs (OPC) Pvt.
 *    Ltd.), the same wording as the MolarPlus site. Its CIN is not yet
 *    printed anywhere; add it once confirmed.
 * 2. A named Grievance Officer. The DPDP Act and the IT Rules expect a
 *    named person with contact details. Only the support address is
 *    given.
 * 3. The vendors that receive data (WhatsApp provider, email provider,
 *    payment gateway, analytics). They are described by kind, not by
 *    name, because the list has not been verified against the live
 *    account. Name them once it has.
 * 4. The refund window is 3 days from payment or renewal for every plan,
 *    on every site the company runs (MolarPlus, Clino Health, Curogrid,
 *    SyrupDesk), set by the owner on 12 November 2026. Change it on all
 *    four together.
 * 5. Governing law and courts are given as Pune, from the office
 *    address. Confirm.
 *
 * What is deliberately NOT claimed anywhere: HIPAA, ISO 27001, SOC 2,
 * "bank-grade", "100% secure" or any certification. None exists.
 *
 * The hosting facts on the security page (AWS Mumbai, encrypted
 * database storage, 7-day automatic backups) are read from the
 * Terraform in the app repo (`infra/aws`). Re-check them against the
 * live AWS account before launch.
 */

export const LEGAL_UPDATED = "12 November 2026";

const CONTACT = `Write to ${SITE.email}, or to ${SITE.legalName}, ${ADDRESS_LINE}.`;

export const PRIVACY: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `Curogrid is clinic management software from ${SITE.parent}, operated by ${SITE.legalName}, with its office at ${ADDRESS_LINE}. In this policy “we” means ${SITE.legalName} and “Curogrid” means the software and this website.`,
      "This policy covers two different things: this public website, and the Curogrid software that clinics use. They handle very different information, so they are described separately.",
    ],
  },
  {
    heading: "This website",
    paragraphs: ["When you visit this website we collect:"],
    list: [
      "What you send us through a form: your name, mobile number, clinic name and message.",
      "How the site is used: pages viewed, buttons pressed, the kind of device and browser, and an approximate location derived from your IP address. Where recordings of a visit are made, anything typed into a form is masked.",
    ],
    after: [
      "We use this to call you back, to answer your question and to improve the site. We do not sell it and we do not use it for advertising on other sites.",
    ],
  },
  {
    heading: "The Curogrid software",
    paragraphs: [
      "A clinic that uses Curogrid stores information about its staff and its patients in it: names, contact details, visits, prescriptions, test results, bills and files the clinic uploads.",
      "That information belongs to the clinic. The clinic decides what is recorded and why, and is responsible to its patients for it. We hold and process it only to provide the software to that clinic, on the clinic's instructions. In the terms of India's Digital Personal Data Protection Act, 2023, the clinic is the data fiduciary and we act as its data processor.",
      "If you are a patient and want to see, correct or remove your record, ask your clinic. We will help the clinic do it.",
    ],
  },
  {
    heading: "Who else handles the information",
    paragraphs: ["We use a small number of service providers to run Curogrid. They may handle information only to provide their service to us:"],
    list: [
      "A cloud hosting provider, with servers in India (Mumbai).",
      "Messaging providers, to send WhatsApp and email reminders a clinic chooses to send.",
      "A payment processor, to collect subscription payments from clinics. We do not store card numbers.",
      "An analytics provider, for this website.",
      ...(ADS_ID ? ["Google, to measure which of our search ads lead to a demo request, a call or a new clinic. It receives no patient records."] : []),
    ],
    after: ["We disclose information when the law requires it. We do not sell patient records, and we do not share them with pharmaceutical companies, advertisers, insurers or anyone else."],
  },
  {
    heading: "Where it is kept, and for how long",
    paragraphs: [
      "Clinic and patient records are stored on servers in India.",
      "A clinic's records are kept for as long as the clinic has an account. When a clinic closes its account, it can ask for its records to be exported and then deleted. Indian law requires doctors to keep patient records for a period of years; that duty is the clinic's, and a clinic should export its records before asking for deletion.",
      "Messages sent through this website's forms are kept for as long as we are in conversation with you, and removed on request.",
    ],
  },
  {
    heading: "Your choices",
    list: [
      "Ask what we hold about you, and ask us to correct or delete it.",
      "Withdraw consent to being contacted, at any time.",
      "Complain to us, and if you are not satisfied, to the Data Protection Board of India.",
    ],
    after: [CONTACT],
  },
  {
    heading: "Changes",
    paragraphs: ["If this policy changes in a way that matters, we will say so on this page and change the date at the top."],
  },
];

export const TERMS: LegalSection[] = [
  {
    heading: "The agreement",
    paragraphs: [
      `These terms are between ${SITE.legalName} (“we”), which operates Curogrid, and the clinic or person that creates a Curogrid account (“you”). By creating an account you agree to them.`,
      "If you create an account for a clinic, you confirm that you are allowed to do so on its behalf.",
    ],
  },
  {
    heading: "What Curogrid is, and is not",
    paragraphs: [
      "Curogrid is software for running a clinic: tokens, appointments, patient records, prescriptions, billing and stock.",
      "Curogrid is a record-keeping tool. It is not a medical device and it does not give medical advice. Lists of medicines, tests, diagnoses and starter prices are conveniences for typing; every clinical decision, every dose and every price is yours. You are responsible for checking what you record and what you prescribe.",
    ],
  },
  {
    heading: "Your account",
    list: [
      "Give each member of staff their own login. Do not share passwords.",
      "You are responsible for what is done under your clinic's logins.",
      "Tell us promptly if you believe an account has been misused.",
    ],
  },
  {
    heading: "Plans and payment",
    paragraphs: [
      `New clinics receive a ${TRIAL_DAYS}-day trial of the ${TRIAL_PLAN} plan. After the trial, continued use needs a paid plan: ${PLANS.map((plan) => `${plan.name} at ${rupees(plan.monthly)} a month or ${rupees(plan.annual)} a year`).join(", or ")}.`,
      `Plans are paid in advance, by the month or by the year, to ${SITE.legalName}. A plan starts as soon as its payment succeeds. Prices may change; a change applies from your next renewal, and we will tell you before it does. Taxes are added where they apply.`,
      "Refunds are covered by the refund policy.",
    ],
  },
  {
    heading: "Your data",
    paragraphs: [
      "The records you put into Curogrid are yours. We use them only to provide the software to you, as the privacy policy describes.",
      "You are responsible for having the right to record your patients' information, and for the duties a clinic has to its patients under Indian law.",
      "You can export your patient list and your bills from the software. If you close your account, ask us and we will help you take your records with you.",
    ],
  },
  {
    heading: "Fair use",
    paragraphs: ["Do not use Curogrid to break the law, to store information you have no right to hold, to try to reach another clinic's records, or to disrupt the service for others."],
  },
  {
    heading: "Availability",
    paragraphs: [
      "We work to keep Curogrid running and to keep your records safe, and we back up the database. We do not promise that it will never be interrupted.",
    ],
  },
  {
    heading: "Liability",
    paragraphs: [
      "Curogrid is provided as it is. To the extent the law allows, we are not liable for indirect losses, for loss of income, or for clinical outcomes. Our total liability to you in any year is limited to what you paid us for Curogrid in that year.",
      "Nothing here limits liability that the law does not allow to be limited.",
    ],
  },
  {
    heading: "Ending the agreement",
    paragraphs: [
      "You can stop using Curogrid at any time. We may suspend or close an account that breaks these terms or is not paid for, after giving notice where that is reasonable.",
    ],
  },
  {
    heading: "Law and contact",
    paragraphs: [
      "These terms are governed by the laws of India. Disputes are subject to the courts at Pune, Maharashtra.",
      CONTACT,
    ],
  },
];

export const REFUNDS: LegalSection[] = [
  {
    heading: "Overview",
    paragraphs: [
      `Curogrid is sold and operated by ${SITE.legalName}. This policy explains when a paid plan is refunded and how cancelling works. It covers every paid plan, ${PLANS.map((plan) => plan.name).join(" and ")}, on monthly and yearly billing.`,
      `Every clinic starts with a ${TRIAL_DAYS}-day trial of the ${TRIAL_PLAN} plan, without paying. The trial is not charged, so it is not covered by this policy: if you do not choose a plan when it ends, nothing is billed and no refund is needed.`,
    ],
  },
  {
    heading: "Refund eligibility",
    list: [
      "Every paid plan, monthly or yearly, can be refunded in full if you ask within 3 days of the payment. The same 3-day window applies from the date of every renewal. Requests after 3 days are not eligible.",
      "Charged by mistake, charged twice, or charged after you cancelled: tell us and we refund it in full, whatever the date.",
    ],
  },
  {
    heading: "When a refund is not given",
    list: [
      "The request is made more than 3 days after the payment or renewal.",
      "The account was suspended or closed for breaking the terms of service.",
      "Part of a month already used on a monthly plan.",
      "Onboarding, data import or training that has already been delivered.",
      "Usage-based charges already consumed, such as WhatsApp or SMS messages already sent.",
      "A move to a smaller plan in the middle of a billing period. It takes effect at the next renewal, and the difference is not refunded.",
      "Goods and Services Tax already paid to the government, where the refund falls outside the refund window.",
    ],
  },
  {
    heading: "How to ask for a refund",
    paragraphs: [
      `Email ${SITE.email} with the subject "Refund request" and your clinic's name, the plan, the mobile number you sign in with, and the payment date. You can also message us on WhatsApp or call ${SITE.phoneDisplay}.`,
      "We reply within 2 business days. An approved refund goes back to the original payment method within 7 to 10 business days, depending on your bank or payment provider.",
    ],
  },
  {
    heading: "Cancelling",
    paragraphs: [
      "You can cancel a plan at any time, from the Subscription page in Curogrid or by writing to us. Cancelling stops the next renewal. It does not by itself refund the current period: your plan stays active until the end of the period you have already paid for.",
      "Cancelling does not delete your records. You can export them from Settings, Data backup. Closing the account and deleting its records is a separate request, described on the Delete your account page.",
    ],
  },
  {
    heading: "Delivery of the service",
    paragraphs: [
      "Curogrid is software delivered online. Nothing is shipped. Payment is taken on Cashfree's secure page, and your plan is switched on in your account as soon as the payment succeeds, usually within minutes. If a paid plan is not active within 24 hours of payment, contact us and we will activate it or refund you.",
    ],
  },
  {
    heading: "Payment disputes",
    paragraphs: [
      "If you believe a charge is wrong, please contact us before raising a chargeback with your bank. A chargeback raised without contacting us first may lead to the account being paused while it is looked into.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [CONTACT, `WhatsApp or call ${SITE.phoneDisplay}.`],
  },
];

/**
 * Written from what this site loads: PostHog analytics (only when
 * NEXT_PUBLIC_POSTHOG_KEY is set, default persistence, so a first-party
 * cookie plus local storage) and, only when NEXT_PUBLIC_GOOGLE_ADS_ID is
 * set, the Google Ads conversion tag (components/GoogleAds.tsx, with ad
 * personalisation off). The Google lines below switch on and off with that
 * tag, so the policy always says what the site actually loads. If another
 * script is added, change "This website" with it.
 */
export const COOKIES: LegalSection[] = [
  {
    heading: "What cookies are",
    paragraphs: [
      "Cookies are small text files a website stores on your computer or phone. They let a site remember things, such as that you are signed in.",
      `This policy explains how ${SITE.legalName} (“we”) uses cookies and similar storage on this website and in the Curogrid software.`,
    ],
  },
  {
    heading: "This website",
    paragraphs: [ADS_ID ? "This website uses two kinds of cookie:" : "This website uses one kind of cookie:"],
    list: [
      "Analytics (PostHog): a first-party cookie and browser storage that count visits and show which pages and buttons are used, so we can improve the site. Anything typed into a form is masked. It is not used for advertising.",
      ...(ADS_ID
        ? [
            "Ad measurement (Google Ads): when you arrive from one of our Google ads, a cookie notes that click, so we can see whether it led to a demo request, a call or a new clinic. It is used to measure our own ads, not to show you ads elsewhere, and ad personalisation is switched off.",
          ]
        : []),
    ],
    after: [
      ADS_ID
        ? "This website does not use remarketing or ad personalisation cookies."
        : "This website does not use advertising or cross-site tracking cookies.",
    ],
  },
  {
    heading: "The Curogrid software",
    paragraphs: ["Once you sign in, Curogrid uses cookies and browser storage only for things it cannot work without:"],
    list: [
      "Keeping you signed in.",
      "Security, such as protecting forms from being submitted by another site.",
      "Remembering settings you choose, such as language or layout.",
    ],
    after: [
      ADS_ID
        ? "The software loads no advertising tag, with one exception: when a new clinic signs up after clicking one of our Google ads, the signup screen tells Google that the click led to a signup. That screen shows no patient information, and no other screen loads anything from Google."
        : "There are no advertising cookies in the software, and none on any screen that shows patient information.",
    ],
  },
  {
    heading: "Third parties",
    paragraphs: [
      "When you pay for a plan, the payment page is run by Cashfree, which may set its own cookies to process the payment safely and prevent fraud. Those cookies are covered by Cashfree's own policy.",
    ],
  },
  {
    heading: "How long they last",
    list: [
      "Session cookies: deleted when you close the browser.",
      "Sign-in: until you sign out, or the session expires.",
      "Analytics: up to 1 year.",
      "Settings: up to 1 year.",
    ],
  },
  {
    heading: "Controlling cookies",
    paragraphs: [
      "Every browser lets you see, block and delete cookies in its settings: in Chrome, Settings, then Privacy and security; in Safari, Settings, then Privacy; in Firefox, Settings, then Privacy and Security; in Edge, Settings, then Cookies and site permissions. Blocking analytics cookies does not affect the site. Blocking the software's own cookies will sign you out.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [CONTACT],
  },
];

export const SECURITY: LegalSection[] = [
  {
    heading: "Where your records are kept",
    paragraphs: [
      "Curogrid runs on Amazon Web Services in the Mumbai region. Clinic and patient records are stored in India.",
    ],
  },
  {
    heading: "Each clinic's records are separate",
    paragraphs: [
      "Every clinic is a separate tenant. A person signed in to one clinic cannot open another clinic's patients, bills or reports.",
    ],
  },
  {
    heading: "Protection in storage and in transit",
    list: [
      "The database's storage is encrypted.",
      "The connection between your browser or phone and Curogrid is encrypted (HTTPS).",
      "The database accepts connections only from Curogrid's own server, not from the internet.",
    ],
  },
  {
    heading: "Backups",
    paragraphs: ["The database is backed up automatically every day, and each backup is kept for seven days."],
  },
  {
    heading: "Who can see what inside your clinic",
    list: [
      "Each member of staff has their own login.",
      "Each login has a role. You decide what each role can open: a receptionist need not see clinical notes, and a doctor need not see the accounts.",
      "An audit log records who did what.",
    ],
  },
  {
    heading: "What we do not claim",
    paragraphs: [
      "Curogrid does not hold a security certification such as ISO 27001 or SOC 2, and we will not use those names until it does. No system is perfectly secure. What we can do is tell you plainly what is in place.",
    ],
  },
  {
    heading: "Reporting a problem",
    paragraphs: [`If you believe you have found a security problem in Curogrid, write to ${SITE.email}. We will reply.`],
  },
];

/**
 * Deleting an account, for the app stores: Google Play requires a page that
 * says how a user of the app asks for their account and data to be deleted,
 * what is deleted, and what is kept and for how long. Deletion is done by
 * support on request today; there is no delete button in the app. Keep this
 * in step with "Where it is kept, and for how long" in PRIVACY.
 */
export const DELETE_ACCOUNT: LegalSection[] = [
  {
    heading: "Who this is for",
    paragraphs: [
      `This page is for people who sign in to Curogrid (the app "Curogrid: Clinic Management" on Android and iPhone, and app.curogrid.com), made by ${SITE.parent} and operated by ${SITE.legalName}: clinic owners, doctors and clinic staff.`,
      "If you are a patient, your record belongs to your clinic. Ask your clinic to correct or remove it; we will help the clinic do it.",
    ],
  },
  {
    heading: "If you work at a clinic",
    paragraphs: ["Your account belongs to your clinic. To delete it:"],
    list: [
      "Ask the clinic's owner or admin to remove you in Staff. You can no longer sign in from that moment.",
      `Or write to us yourself, from the mobile number you sign in with: WhatsApp ${SITE.phoneDisplay}, or email ${SITE.email}, with "Delete my Curogrid account" and your clinic's name.`,
    ],
  },
  {
    heading: "If you own the clinic",
    paragraphs: ["Deleting the owner's account closes the clinic's account and deletes its records. To do it:"],
    list: [
      "Download what you need first. Indian law requires doctors to keep patient records for a period of years, and that duty is yours. Ask us and we will send you an export of your patients, visits and bills.",
      `Write to us from the clinic owner's mobile number: WhatsApp ${SITE.phoneDisplay}, or email ${SITE.email}, with "Delete my clinic's Curogrid account" and the clinic's name.`,
      "We confirm it is you with a code sent to that number, and tell you when it is done.",
    ],
  },
  {
    heading: "What is deleted",
    list: [
      "Your account: your name, mobile number, email, PIN and the phones and computers you signed in on.",
      "For a clinic that closes: its patients, visits, prescriptions, case papers, bills, appointments, staff, uploaded files and photos.",
      "We delete within 30 days of confirming the request. Copies in our automatic backups expire within a further 7 days.",
    ],
  },
  {
    heading: "What is kept, and for how long",
    list: [
      "The invoices and payments for your Curogrid subscription, for as long as Indian tax law requires (up to 8 years).",
      "A record that you asked for deletion and when it was done, so we can show it was done.",
      "Nothing else. We do not keep patient records after a clinic's account is deleted.",
    ],
    after: [CONTACT],
  },
];
