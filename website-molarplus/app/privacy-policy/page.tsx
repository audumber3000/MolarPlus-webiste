import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy - MolarPlus Dental Clinic Management Software',
  description:
    'MolarPlus Privacy Policy. What we collect, how we use and protect it, who we share it with, how Google Calendar, Meta lead ads and the optional AI features handle data, and your rights.',
  keywords: 'MolarPlus privacy policy, dental software privacy, clinic management data protection, DPDP',
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  openGraph: {
    title: 'Privacy Policy - MolarPlus',
    description: 'How we protect your data when you use MolarPlus dental clinic management software.',
    url: `${SITE_URL}/privacy-policy`,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl font-bold text-gray-900 mb-4">{children}</h2>
);
const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">{children}</h3>
);
const List = ({ children }: { children: React.ReactNode }) => (
  <ul className="list-disc pl-6 space-y-2 mt-4">{children}</ul>
);

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <section className="pt-12 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: 28 November 2026</p>

          <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
            <section>
              <H2>1. Who we are</H2>
              <p>
                MolarPlus is dental clinic management software, available on the web, Android, iOS and desktop. It is
                operated by Upclick Labs (OPC) Pvt. Ltd. (&quot;MolarPlus&quot;, &quot;we&quot;, &quot;our&quot; or
                &quot;us&quot;). This policy explains what information we collect, how we use and protect it, who we
                share it with, and the choices you have. It applies to molarplus.com, the MolarPlus apps and the
                related services (together, the &quot;Service&quot;).
              </p>
            </section>

            <section>
              <H2>2. Clinics and patients: whose data is it?</H2>
              <p>
                A clinic that uses MolarPlus decides what patient information it records and why. For that patient
                information the clinic is the data fiduciary (the controller), and MolarPlus processes it on the
                clinic&apos;s behalf, only to provide the Service to that clinic. If you are a patient and want to see,
                correct or delete your records, please contact your clinic; we will help the clinic respond.
              </p>
              <p className="mt-4">
                For the accounts of clinic owners and staff, and for visitors to our website, MolarPlus is the data
                fiduciary.
              </p>
            </section>

            <section>
              <H2>3. What we collect</H2>
              <List>
                <li>
                  <strong>Account information:</strong> name, mobile number, email address, role, sign-in PIN (stored
                  only as a secure hash), and clinic details such as name, address, timings and GST number.
                </li>
                <li>
                  <strong>Clinic records entered by the clinic:</strong> patient details, appointments, clinical notes,
                  dental charts, prescriptions, X-rays, documents, invoices and payments.
                </li>
                <li>
                  <strong>Payment information:</strong> plan, amount and payment status. Card, UPI and bank details are
                  handled by our payment partners and are never stored by MolarPlus.
                </li>
                <li>
                  <strong>Usage and device information:</strong> pages and features used, app version, device type,
                  error reports and, in the mobile app, privacy-masked session recordings, used to fix problems and
                  improve the Service.
                </li>
                <li>
                  <strong>Communications:</strong> messages you send to our support team.
                </li>
                <li>
                  <strong>Data from connected services:</strong> only when the clinic chooses to connect one, such as
                  Google Calendar (see section 6) or the clinic&apos;s Facebook Page for ad leads (see section 7).
                </li>
                <li>
                  <strong>Data used by the AI features:</strong> only when the clinic switches one on, as section 8
                  describes.
                </li>
              </List>
            </section>

            <section>
              <H2>4. How we use it</H2>
              <List>
                <li>To provide the Service: scheduling, records, billing, reports and reminders the clinic sets up</li>
                <li>To send messages the clinic asks us to send, such as appointment reminders and bills on WhatsApp, SMS or email</li>
                <li>To sign you in, keep accounts secure and prevent fraud and abuse</li>
                <li>To process subscription payments and issue GST invoices</li>
                <li>To provide support, and to tell you about changes to the Service</li>
                <li>To understand how the Service is used, fix problems and improve it</li>
                <li>To meet legal obligations</li>
              </List>
              <p className="mt-4">
                We do not sell personal information, and we do not use patient information for advertising.
              </p>
            </section>

            <section>
              <H2>5. Who we share it with</H2>
              <p>
                We share information only with service providers that help us run the Service, under contracts that
                limit their use of it to that purpose, and only as much as each needs:
              </p>
              <List>
                <li><strong>Hosting, storage and backups:</strong> Amazon Web Services and Cloudflare</li>
                <li><strong>WhatsApp, SMS and email delivery:</strong> MSG91 and Zoho ZeptoMail</li>
                <li><strong>Payments:</strong> Cashfree Payments (India) and Dodo Payments (outside India)</li>
                <li><strong>Notifications and analytics:</strong> Google Firebase, PostHog and Sentry</li>
                <li><strong>Services a clinic chooses to connect:</strong> for example Google Calendar, Meta (Facebook and Instagram lead ads) or the clinic&apos;s own WhatsApp number</li>
                <li><strong>AI services:</strong> Anthropic (the Claude AI models), for AI-assisted note drafting and handwriting extraction, and for the AI features a clinic switches on (see section 8)</li>
              </List>
              <p className="mt-4">
                We may also disclose information when required by law or a valid legal request, or to protect the
                rights, safety and security of our users and the Service. If MolarPlus is ever part of a merger or
                acquisition, this policy will continue to apply to the information transferred.
              </p>
            </section>

            <section>
              <H2>6. Google user data (Google Calendar)</H2>
              <p>
                A clinic owner can connect the clinic&apos;s Google account to MolarPlus from Control Center &gt;
                Integrations &gt; Calendar. Nothing is accessed unless the owner connects it, and the owner can
                disconnect at any time.
              </p>

              <H3>What we access</H3>
              <List>
                <li>
                  <strong>The list of calendars in the account</strong> (calendar.calendarlist.readonly), so the owner
                  can choose which calendars to show in MolarPlus.
                </li>
                <li>
                  <strong>Events on the calendars the owner chooses</strong> (calendar.events.readonly): the title, time
                  and location of each event.
                </li>
                <li>
                  <strong>One calendar that MolarPlus creates for itself</strong> (calendar.app.created), named
                  &quot;MolarPlus · &lt;clinic name&gt;&quot;. MolarPlus can only write to this calendar, never to the
                  account&apos;s other calendars.
                </li>
                <li>The email address of the connected Google account, to show which account is connected.</li>
              </List>

              <H3>How we use it</H3>
              <List>
                <li>Events from the chosen calendars appear on the clinic&apos;s MolarPlus calendar as read-only busy time, so staff do not double-book a doctor. MolarPlus never changes or deletes these events.</li>
                <li>The clinic&apos;s MolarPlus appointments are written to the MolarPlus calendar and kept up to date when they are booked, moved or cancelled. Patient phone numbers and clinical notes are never sent to Google, and the clinic chooses whether event titles show the patient&apos;s name, their initials, or only the word &quot;Appointment&quot;.</li>
                <li>Google data, whether raw or aggregated and anonymized, is used only to provide and improve these calendar features for the clinic that connected it. It is not used for advertising, credit or lending decisions, or any other purpose, and it is not sold.</li>
                <li>Google Calendar data is not used to develop, improve or train AI or machine learning models, and it is not sent to any AI or machine learning service.</li>
                <li>People at MolarPlus do not read Google data, except with the clinic&apos;s permission for support, for security, or where the law requires it.</li>
              </List>

              <H3>Who we share it with</H3>
              <p>
                Google data, raw or aggregated and anonymized, is not shared with, transferred to or sold to anyone,
                including advertisers and data brokers. The only exceptions are Amazon Web Services, which hosts our
                servers and database and holds the data only to run the Service for us, and disclosure where the law
                requires it. Appointments the clinic chooses to sync are sent to the clinic&apos;s own Google account.
              </p>

              <H3>How we store and protect it</H3>
              <List>
                <li>Google data travels only over encrypted connections (HTTPS).</li>
                <li>Google access and refresh tokens are encrypted at rest with a separate key and are never shown in the app or returned by our API.</li>
                <li>Only the clinic owner can connect, change or disconnect Google Calendar. Event details are visible only to that clinic&apos;s staff, inside their signed-in account.</li>
                <li>Access to our production systems is limited to the people who need it to run the Service.</li>
              </List>

              <H3>Keeping and deleting it</H3>
              <p>
                While Google Calendar is connected, we keep only the events needed to draw the clinic&apos;s calendar:
                those from 30 days in the past to 180 days ahead. Older events drop out as the calendar moves forward.
              </p>
              <p>
                When the clinic disconnects Google Calendar, we revoke our access with Google and delete the stored
                Google events, calendar list and tokens straight away. If the clinic&apos;s MolarPlus account is closed,
                its Google data is deleted along with its other records, as section 10 describes. Backup copies expire
                on our rolling backup cycle, normally within 7 days. The owner
                can also choose to remove the MolarPlus calendar from the Google account when disconnecting. Access can
                also be removed from the Google account at any time at{' '}
                <a href="https://myaccount.google.com/permissions" className="text-blue-600 hover:text-blue-700">
                  myaccount.google.com/permissions
                </a>
                .
              </p>

              <H3>Limited Use</H3>
              <p>
                MolarPlus&apos;s use and transfer to any other app of information received from Google APIs will adhere
                to the{' '}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  className="text-blue-600 hover:text-blue-700"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>
            </section>

            <section>
              <H2>7. Meta user data (Facebook and Instagram lead ads)</H2>
              <p>
                A clinic owner can connect the clinic&apos;s Facebook Page to MolarPlus from Control Center &gt;
                Integrations &gt; CRM &amp; Leads &gt; Meta Ads, so that people who fill in the clinic&apos;s lead forms
                on Facebook or Instagram reach the clinic&apos;s Leads list in MolarPlus. Nothing is accessed unless the
                owner connects it, and the owner can disconnect at any time.
              </p>

              <H3>What we access</H3>
              <List>
                <li>
                  <strong>The name and id of the Facebook account that connects</strong>, and the list of Pages it
                  manages (pages_show_list, business_management), so the owner can choose the clinic&apos;s Page.
                </li>
                <li>
                  <strong>The chosen Page&apos;s lead forms and the leads submitted to them</strong> (leads_retrieval,
                  pages_manage_metadata, pages_read_engagement): the answers the person typed into the form, such as
                  their name, phone number, email and the treatment they asked about, with the time they submitted it
                  and the name of the form, ad and campaign it came from.
                </li>
                <li>
                  <strong>Daily spend per campaign</strong> for the ad account the owner chooses (ads_read), only if the
                  owner chooses one, so MolarPlus can show the clinic its cost per lead and per new patient.
                </li>
              </List>

              <H3>How we use it</H3>
              <List>
                <li>Each lead is added to the clinic&apos;s Leads list so its staff can call or message the person and book an appointment. The clinic decides which forms are brought in.</li>
                <li>Spend figures are used only to show the clinic its own advertising results.</li>
                <li>Meta data, whether raw or aggregated and anonymized, is used only to provide these features to the clinic that connected it. It is not used for our own advertising, not sold, and not used to develop, improve or train AI or machine learning models.</li>
                <li>People at MolarPlus do not read Meta data, except with the clinic&apos;s permission for support, for security, or where the law requires it.</li>
              </List>

              <H3>Who we share it with</H3>
              <p>
                Meta data is not shared with, transferred to or sold to anyone, including advertisers and data brokers.
                The only exceptions are Amazon Web Services, which hosts our servers and database and holds the data
                only to run the Service for us, the messaging providers in section 5 when the clinic chooses to message
                a lead, and disclosure where the law requires it.
              </p>

              <H3>How we store and protect it</H3>
              <List>
                <li>Meta data travels only over encrypted connections (HTTPS), and every notice Meta sends us is checked against Meta&apos;s signature before it is accepted.</li>
                <li>Facebook access tokens are encrypted at rest with a separate key and are never shown in the app or returned by our API.</li>
                <li>Only the clinic owner can connect, change or disconnect Meta Ads. Leads are visible only to that clinic&apos;s staff, inside their signed-in account.</li>
              </List>

              <H3>Keeping and deleting it</H3>
              <p>
                A lead, once brought in, is the clinic&apos;s record of an enquiry made to it, and is kept and deleted
                like the clinic&apos;s other records, as section 10 describes. A person who wants their enquiry removed
                can ask the clinic, or ask us at the address in section 15.
              </p>
              <p>
                When the clinic disconnects Meta Ads, or the account owner removes MolarPlus from their Facebook
                settings, we stop receiving leads and delete the stored Facebook tokens straight away. When a person
                asks Meta to delete the data MolarPlus holds about their Facebook account, we delete their Facebook
                connection and tokens and give them a confirmation code to check the request. Access can also be
                removed at any time from Facebook at Settings &gt; Business integrations. Backup copies expire on our
                rolling backup cycle, normally within 7 days.
              </p>
            </section>

            <section>
              <H2>8. AI features: the WhatsApp receptionist and the Google profile agent</H2>
              <p>
                MolarPlus offers two optional AI features. Each stays off until the clinic owner switches it on, and
                the owner can switch it off at any time from Control Center &gt; AI Agents.
              </p>

              <H3>What they do</H3>
              <List>
                <li>
                  <strong>WhatsApp receptionist.</strong> Answers patients who message the clinic&apos;s own WhatsApp
                  number, and books, moves or cancels their appointments within the clinic&apos;s opening hours and
                  booking rules. It hands anything clinical or urgent, and questions about bills, reports or
                  complaints, to the clinic&apos;s team. It never gives medical advice, and it tells anyone who asks
                  that it is an automated assistant. A clinic can use it in suggest mode, where it only drafts replies
                  for staff to send.
                </li>
                <li>
                  <strong>Google profile agent.</strong> Drafts replies to the clinic&apos;s Google reviews and short,
                  informational posts for its Google Business Profile. The clinic approves them, except that the owner
                  may let replies to 4 and 5-star reviews post by themselves. Replies to reviews of 3 stars or below
                  always wait for the clinic, and replies never mention anyone&apos;s health or treatment.
                </li>
              </List>

              <H3>What is processed</H3>
              <List>
                <li>
                  For the WhatsApp receptionist: the recent messages in that chat, the first name and upcoming
                  appointments linked to that WhatsApp number at that clinic, the clinic&apos;s free appointment times,
                  and the clinic details the clinic chose to share (such as hours, address, doctors, treatments and,
                  if the clinic allows it, prices).
                </li>
                <li>
                  For the Google profile agent: the reviewer&apos;s first name, the star rating and review text, and
                  the clinic&apos;s name, phone and chosen sign-off; for posts, the clinic&apos;s name, city,
                  treatments and the topics it asked for.
                </li>
                <li>
                  Case papers, clinical notes, prescriptions, X-rays, bills and patients&apos; phone numbers are not
                  sent to the AI service, beyond anything a patient writes in the chat itself.
                </li>
              </List>

              <H3>Who processes it</H3>
              <p>
                The AI features use the Claude models of Anthropic, PBC, which processes this information as our
                sub-processor, only to produce the reply or draft the clinic asked for. Under Anthropic&apos;s
                commercial terms it does not use this information to train its models, and it keeps it only for a
                short period for safety and abuse monitoring. Anthropic is based in the United States, so this
                information may be processed outside India, under contractual safeguards. Replies are sent from the
                clinic&apos;s own WhatsApp number or Google profile.
              </p>

              <H3>Google Business Profile data</H3>
              <p>
                The Google profile agent needs the clinic owner to connect the Google account that manages the
                clinic&apos;s Business Profile. MolarPlus then reads that location&apos;s reviews and replies, and
                posts the replies and updates the clinic approved or allowed. Review text is sent to Anthropic only to
                draft that clinic&apos;s reply, a feature the clinic switched on. Google Business Profile data is not
                used to develop, improve or train AI or machine learning models, ours or anyone else&apos;s, and it is
                not used for advertising or sold. Its tokens are encrypted at rest, and when the clinic disconnects,
                we revoke our access with Google and delete the stored reviews, drafts and tokens straight away. Our
                use of this data also follows the Google API Services User Data Policy, as section 6 describes.
              </p>

              <H3>Records and control</H3>
              <List>
                <li>
                  Every decision the receptionist makes is recorded for the clinic, so its staff can see what was said
                  and why. These records are deleted after 90 days.
                </li>
                <li>
                  A patient can ask to talk to a person at any time. Staff can take over or stop the receptionist in
                  any chat, and it steps back from a chat as soon as someone from the clinic replies.
                </li>
                <li>
                  People at MolarPlus look at these records only for support with the clinic&apos;s permission, for
                  security, to check the AI features work safely, or where the law requires it.
                </li>
              </List>
            </section>

            <section>
              <H2>9. How we protect information</H2>
              <List>
                <li>All traffic to and from the Service is encrypted in transit (HTTPS)</li>
                <li>Credentials for connected services are encrypted at rest, and sign-in PINs are stored only as secure hashes</li>
                <li>Role-based permissions let each clinic decide what each staff member can see and do</li>
                <li>Sensitive actions, such as deleting a patient or a paid bill, need the clinic&apos;s master password</li>
                <li>Regular backups, and access to production systems limited to the people who need it</li>
              </List>
              <p className="mt-4">
                No system is perfectly secure. If a breach affects your information, we will tell the affected clinics
                and the authorities as the law requires.
              </p>
            </section>

            <section>
              <H2>10. How long we keep it</H2>
              <p>
                We keep account and clinic records for as long as the clinic&apos;s account is active. When an account
                is closed, the clinic can export its data for 30 days, after which it is deleted from our live systems.
                Backup copies expire on a rolling cycle shortly after. We keep invoices and payment records for as long
                as tax and accounting laws require.
              </p>
            </section>

            <section>
              <H2>11. Your rights</H2>
              <p>Subject to applicable law, including India&apos;s Digital Personal Data Protection Act, 2023, you can:</p>
              <List>
                <li>Ask for a summary of the personal information we hold about you</li>
                <li>Ask us to correct or update it</li>
                <li>Ask us to delete it, where we are not required to keep it</li>
                <li>Withdraw consent you have given, for example by disconnecting a connected service</li>
                <li>Export your clinic&apos;s data at any time</li>
                <li>Raise a grievance with us, and if it is not resolved, with the Data Protection Board of India</li>
                <li>Nominate another person to exercise these rights on your behalf</li>
              </List>
              <p className="mt-4">
                Patients should send requests about their records to their clinic, as explained in section 2.
              </p>
            </section>

            <section>
              <H2>12. Children</H2>
              <p>
                MolarPlus accounts are for adults (18 and over) who run or work at a clinic. Clinics may record the
                details of patients who are children; in that case the clinic is responsible for obtaining the consent
                of a parent or guardian.
              </p>
            </section>

            <section>
              <H2>13. Cookies</H2>
              <p>
                We use cookies and similar technologies to keep you signed in and to understand how the website is used.
                See our <Link href="/cookies-policy" className="text-blue-600 hover:text-blue-700">Cookies Policy</Link>.
              </p>
            </section>

            <section>
              <H2>14. Changes to this policy</H2>
              <p>
                We may update this policy from time to time. We will post the new version on this page and update the
                date at the top, and we will tell clinics by email or in the app about any significant change.
              </p>
            </section>

            <section>
              <H2>15. Contact and grievance officer</H2>
              <p>For questions, requests or complaints about privacy, please contact our Grievance Officer:</p>
              <p className="mt-2">
                <strong>Email:</strong> support@molarplus.com
                <br />
                <strong>Phone:</strong> +91 9594078777
                <br />
                <strong>Address:</strong> Upclick Labs (OPC) Pvt. Ltd., Sky Loft, opposite Golf Course, Shastrinagar,
                Yerawada, Pune, Maharashtra 411006, India
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
