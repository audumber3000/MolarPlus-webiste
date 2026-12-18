# Google search ads for Curogrid

How the site measures ads, what to switch on before the first rupee is spent, and a
starting campaign. The tracking code is already in the site and the app; it does
nothing until the values below are set.

## 1. Before the ads go live (about an hour)

### a. Create the conversions in Google Ads

Goals → Conversions → New conversion action → Website → "Add a conversion action manually".
Create these five. For each one, copy the **conversion label**: the part after the
slash in its `send_to` value (`AW-123456789/AbC-dEfGhIjK` → `AbC-dEfGhIjK`).

| Conversion | Category | Primary? | Count | Where it fires |
|---|---|---|---|---|
| Clinic created | Sign-up | **Primary** | One | The app, the moment a new clinic is made after an ad click (`curogrid-app/src/lib/adsConversion.ts`) |
| Demo or call-back request | Submit lead form | **Primary** | One | The site, when the book-demo or contact form is sent |
| Phone call tap | Phone call lead | Secondary | One | The site, any tap on the phone number |
| WhatsApp chat | Contact | Secondary | One | The site, any WhatsApp link or button |
| Trial button click | Begin checkout | Secondary | One | The site, any "Start free trial" button |

Primary conversions are what Google bids for. Keep the trial button click secondary:
it counts intent, not a clinic, and would teach the bidding to buy clicks that never
sign up.

Also: Settings → Account settings → **Auto-tagging on** (it is on by default). Without it
there is no click ID to credit.

### b. Set the values

**Website** (Vercel → curogrid website project → Settings → Environment Variables,
Production), then redeploy (`vercel deploy --prod` from `website-curogrid/`):

```
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-123456789
NEXT_PUBLIC_GOOGLE_ADS_LABEL_DEMO=<Demo or call-back request label>
NEXT_PUBLIC_GOOGLE_ADS_LABEL_CALL=<Phone call tap label>
NEXT_PUBLIC_GOOGLE_ADS_LABEL_WHATSAPP=<WhatsApp chat label>
NEXT_PUBLIC_GOOGLE_ADS_LABEL_TRIAL_CLICK=<Trial button click label>
```

**App** (the app's production build environment), then rebuild and deploy the app:

```
VITE_GOOGLE_ADS_ID=AW-123456789
VITE_GOOGLE_ADS_SIGNUP_LABEL=<Clinic created label>
```

Setting `NEXT_PUBLIC_GOOGLE_ADS_ID` also switches on the Google Ads lines in the
cookie and privacy policies (`content/legal.ts`), so the policies always describe
what the site loads.

### c. Check it works

1. Install Google's **Tag Assistant** (tagassistant.google.com) and open
   `https://www.curogrid.com/?gclid=test123`.
2. The tag `AW-…` should show as found. Tap the phone number in the footer: a
   conversion event should appear.
3. Sign up a test clinic from that same browser. On the last step, Tag Assistant
   should show the "Clinic created" conversion on `app.curogrid.com`.
4. In Google Ads, each conversion turns from "Unverified" to "Recording conversions"
   within a day.

How the app sees the ad click: the site's tag writes Google's click cookie on
`curogrid.com`, which `app.curogrid.com` can read. The app loads Google's tag only
on the signup screen, only after a clinic is created, and only when that cookie is
there. No screen with patient records ever loads it.

## 2. A starting campaign

One **Search** campaign, India, English. Start with phrase and exact match only; add
broad match once there are 30+ conversions a month and Smart Bidding is on.

Bidding: start with **Maximise clicks** with a maximum CPC limit for the first two
weeks, while conversions build up. Switch to **Maximise conversions** once the account
has about 15 primary conversions in 30 days.

Locations: start where your current clinics are (Pune, Mumbai, Bengaluru, Hyderabad
and the cities in `content/proof.ts`), then widen. Use "Presence: people in or
regularly in" your targeted locations.

### Ad groups and landing pages

Every ad group lands on the page that answers its search. The speciality pages are
the strongest: their heading, screenshots and FAQ match the search.

| Ad group | Example keywords | Landing page |
|---|---|---|
| Brand | `curogrid`, `curogrid app`, `curogrid login` | `/` |
| Clinic software | `clinic management software`, `clinic software india`, `opd management software`, `clinic billing software`, `patient management software for clinic` | `/` |
| Physiotherapy | `physiotherapy clinic software`, `physiotherapy software`, `physio clinic management software` | `/physiotherapy-clinic-management-software` |
| Dermatology | `skin clinic software`, `dermatology clinic software`, `dermatology software india` | `/dermatology-clinic-management-software` |
| General physician | `opd software for doctors`, `general physician clinic software`, `doctor clinic software` | `/general-physician-clinic-management-software` |
| Paediatrics | `pediatric clinic software`, `child clinic software`, `vaccination software for clinic` | `/pediatric-clinic-management-software` |
| Gynaecology | `gynecology clinic software`, `maternity clinic software` | `/gynecology-clinic-management-software` |
| Eye | `eye clinic software`, `ophthalmology software` | `/eye-clinic-management-software` |
| Orthopaedics | `orthopedic clinic software`, `ortho clinic software` | `/orthopedic-clinic-management-software` |
| ENT | `ent clinic software`, `audiometry software` | `/ent-clinic-management-software` |
| Diabetes | `diabetes clinic software`, `diabetology software` | `/diabetes-clinic-management-software` |
| Surgery | `surgical clinic software`, `general surgeon clinic software` | `/surgical-clinic-management-software` |
| Tokens | `clinic token system`, `opd queue management system`, `token display system for clinic` | `/features/tokens-and-queue` |
| Competitor | `healthplix`, `healthplix alternative`, `healthplix price`, `healthplix pricing` | `/healthplix-alternative` |

The physiotherapy, dermatology and general practice groups match the clinics you
already have (`content/proof.ts`): start there if the budget is small.

**Competitor group:** bidding on the keyword "healthplix" is allowed. Do **not** put
"HealthPlix" in the ad text: Google restricts trademarks in ad copy when the owner
complains, and an ad that names them invites it. Write the ad about Curogrid; the
landing page does the comparing.

### Negative keywords (account level)

```
dental, dentist, dentistry, teeth, tooth
free download, crack, cracked, apk mod, torrent
job, jobs, salary, career, vacancy, internship, course, training, certification
pdf, ppt, template, excel sheet, project, synopsis, github, open source, source code
pharmacy, medical store, chemist, veterinary, vet
hospital management system project, hms project
login, sign in        (on every ad group except Brand)
```

Dental searches should go to MolarPlus, not here.

### Ad text (responsive search ads)

Every line below is true of the product today. Headlines are 30 characters or fewer,
descriptions 90 or fewer. Pin nothing at first; let Google test.

**Clinic software group, headlines:**
- Clinic Management Software
- From ₹399 a Month
- 5-Day Free Trial
- One Price for the Whole Clinic
- Not Priced Per Doctor
- Tokens, Bills, Patient Files
- Ready for Your Speciality
- Set Up for 10 Specialities
- Web and Android App
- Hosted in India, AES-256
- Start Today, No Sales Call
- WhatsApp Reminders Included

**Clinic software group, descriptions:**
- Tokens, appointments, patient files, prescriptions and bills in one place. 5 days free.
- One price for the clinic, not per doctor. Every feature in both plans. From ₹399 a month.
- Sets itself up for your speciality: services, prices and medicines ready on day one.
- Hosted in India, encrypted, backed up daily. Export your whole clinic any time.

**Physiotherapy group, headlines** (use the same pattern for each speciality):
- Physiotherapy Clinic Software
- Book All 6 Sessions at Once
- Body Map and Pain Score
- Home Exercise Sheets
- From ₹399 a Month
- 5-Day Free Trial

**Physiotherapy group, descriptions:**
- Book a whole course of sessions at once. Body map, pain score and home exercises built in.
- Curogrid Physio comes set up for physiotherapy. One price for the clinic. Try 5 days free.

Before reusing a line for another speciality, check it against that speciality's
page: each page lists exactly what that edition does.

### Assets

- **Sitelinks:** Pricing (`/pricing`), Book a demo (`/book-demo`), Specialities
  (`/specialities`), Mobile app (`/mobile-app`), Compare (`/healthplix-alternative`).
- **Callouts:** No sales call needed · Pay monthly · WhatsApp reminders · Export your data
  any time · Hosted in India.
- **Call:** +91 95940 78777, during the hours someone answers.
- **Structured snippet (Types):** Physiotherapy, Dermatology, Paediatrics, Gynaecology,
  Eye, ENT, Orthopaedics, Diabetes, General practice, Surgery.

## 3. What to watch each week

- **Search terms report:** add irrelevant searches as negatives. This matters most in
  the first month.
- **Cost per clinic created**, by ad group. A speciality group that brings calls but
  no signups may need a better page, not a lower bid.
- **PostHog:** `mkt_cta_start_trial` by `placement` shows which button ad visitors use;
  `mkt_cta_call` and `mkt_cta_whatsapp` show who would rather talk.
- **Prices on the comparison page:** re-check HealthPlix's pricing page every three
  months while the competitor group runs (`content/compare.ts`).
