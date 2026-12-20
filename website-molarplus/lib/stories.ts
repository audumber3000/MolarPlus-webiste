/**
 * Clinic stories shown on /reviews. REAL CUSTOMERS ONLY.
 *
 * Every line of a story has to come from the doctor (their video, a message, a
 * call) or from work we really did with that clinic. `source` records where, so
 * anyone can check a sentence later. A quote is only ever the doctor's own words.
 *
 * `hold` keeps a story out of the built site: it shows in `npm run dev` with
 * the reason on it, and goes live when the `hold` line is deleted.
 *
 * ── Videos ────────────────────────────────────────────────────────────────
 * Videos play from YouTube once `youtubeId` is filled in (the part after
 * watch?v= or /shorts/). Until then the copy in public/reviews/ plays.
 */
export type StoryVideo = {
  /** e.g. "dQw4w9WgXcQ". Empty until the video is on the MolarPlus channel. */
  youtubeId: string;
  /** Our own copy, played while `youtubeId` is empty. */
  src: string;
  /** English subtitles for our own copy. */
  captions: string;
  /** Shown on the play button, e.g. "0:26". */
  length: string;
  /** ISO 8601, for search engines, e.g. "PT26S". */
  isoLength: string;
  /** Spoken language, when it is not English. */
  language?: string;
  /** The day it was added to this site. */
  added: string;
};

export type Story = {
  slug: string;
  name: string;
  clinic: string;
  place: string;
  experience?: string;
  /** Portrait photo. Doubles as the video's still. */
  photo: string;
  /** Photos of the clinic itself, shown stacked and uncropped in place of `photo`. */
  clinicPhotos?: ReadonlyArray<{ src: string; alt: string; width: number; height: number }>;
  video?: StoryVideo;
  headline: string;
  quote?: string;
  /** Set when the quote is our translation, e.g. "Hindi". */
  quoteTranslatedFrom?: string;
  paragraphs: string[];
  source: string;
  /** Why this is not live yet. Delete the line to publish. */
  hold?: string;
};

const ALL: ReadonlyArray<Story> = [
  {
    slug: 'tejas-mutha',
    name: 'Dr. Tejas Mutha',
    clinic: "Dr. Mutha's Dental Care",
    place: 'Pune, Maharashtra',
    experience: '10 years in practice',
    photo: '/reviews/tejas-mutha.jpg',
    video: {
      youtubeId: '',
      src: '/reviews/tejas-mutha.mp4',
      captions: '/reviews/tejas-mutha.en.vtt',
      length: '0:26',
      isoLength: 'PT26S',
      added: '2026-12-20',
    },
    headline: 'He wanted something simple. He got his clinic in one place.',
    quote: 'I really like how easy it is to use, and everything is available in one place.',
    paragraphs: [
      'Dr. Mutha has practised dentistry in Pune for around ten years. He started using MolarPlus because he was looking for something simple to manage his clinic and his patient records.',
      'Ease of use is the first thing he mentions. The best part, he says, is that MolarPlus has a mobile app as well as a desktop app. He is happy with it and recommends it to other dentists.',
    ],
    source: 'His video, received 20 September 2026',
  },
  {
    slug: 'st-thomas-dental-center',
    name: 'Dr. Edgar S. Pelayo and Dr. Nalleley L. Acosta',
    clinic: 'St. Thomas Dental Center',
    place: 'Los Algodones, Mexico',
    photo: '/reviews/st-thomas.jpg',
    headline: 'A border town clinic in Mexico, with patients from three countries.',
    paragraphs: [
      'St. Thomas Dental Center looks after patients from Mexico, the United States and Canada, in Spanish and in English. The clinic runs on MolarPlus, including its consent forms.',
      'When a line was hidden on a consent form they printed from an Android phone, they told us. We changed how consent forms print, and every clinic on MolarPlus got the fix.',
    ],
    source:
      'Clinic details and photo from sttdentalmexico.com; consent form printing fixed 27 November 2026. The clinic agreed to be named and to the photo (told to us by the owner, 20 December 2026)',
  },
  {
    slug: 'ankita-vanmali',
    name: 'Dr. Ankita Vanmali',
    clinic: "Dr. Ankita's Smile and Shine Clinic",
    place: 'Mira Road, Maharashtra',
    photo: '/reviews/ankita-vanmali.jpg',
    video: {
      youtubeId: '',
      src: '/reviews/ankita-vanmali.mp4',
      captions: '/reviews/ankita-vanmali.en.vtt',
      length: '0:40',
      isoLength: 'PT40S',
      added: '2026-12-20',
    },
    headline: 'Lab work, bills, X-rays and reminders, all in one app.',
    quote: 'Your bills and everything is generated within 5 to 10 minutes, and everything is in one place.',
    paragraphs: [
      'Dr. Ankita chose MolarPlus because it had everything in it. Documents, lab work and revenue sit together, and her radiographs are uploaded to the same place.',
      'Her patients get their reminders from it too. She says she always recommends it to her colleagues.',
    ],
    source: 'Her video, recorded 3 December 2026',
  },
  {
    slug: 'thakur-dental-clinic',
    name: 'Dr. Neil Thakur',
    clinic: 'Thakur Dental Clinic',
    place: 'Santacruz West, Mumbai',
    photo: '/reviews/thakur-treatment-room.jpg',
    clinicPhotos: [
      {
        src: '/reviews/thakur-treatment-room.jpg',
        alt: 'A treatment room at Thakur Dental Clinic, with a green dental chair',
        width: 960,
        height: 720,
      },
      {
        src: '/reviews/thakur-reception.jpg',
        alt: 'The reception at Thakur Dental Clinic, decorated with red balloons',
        width: 1080,
        height: 1076,
      },
    ],
    headline: 'Their own letterhead, on every bill and prescription.',
    paragraphs: [
      'Dr. Neil, Dr. Genevieve and Dr. Simran Thakur practise together in Santacruz West. The clinic already had a letterhead designed for it, so we built that design into MolarPlus. Their invoices, prescriptions and consent forms now print on it.',
      'They also told us when the items on a bill were not printing in the order they were added. We fixed it, and every clinic on MolarPlus got the same fix.',
    ],
    source:
      'Our own work for the clinic: letterhead live 20 October 2026, bill item order fixed 4 December 2026. Photos from the clinic’s Justdial listing. The clinic agreed to be named and to the photos (told to us by the owner, 20 December 2026)',
  },
  {
    // The edited video is captioned "Dr. Vishal Roa", but he says a different
    // surname himself. First name only until he confirms the spelling.
    slug: 'vishal',
    name: 'Dr. Vishal',
    clinic: 'Vinayak Dental Care',
    place: 'Baloda, Chhattisgarh',
    experience: '10 years in practice',
    photo: '/reviews/vishal.jpg',
    video: {
      youtubeId: '',
      src: '/reviews/vishal.mp4',
      captions: '/reviews/vishal.en.vtt',
      length: '1:00',
      isoLength: 'PT1M',
      language: 'Hindi',
      added: '2026-12-20',
    },
    headline: 'After trying plenty of software, this is the one his staff use too.',
    quote: 'I use it, and my staff use it too. Neither of us has any issue with it.',
    quoteTranslatedFrom: 'Hindi',
    paragraphs: [
      'Dr. Vishal has been in practice for ten years and has used quite a lot of software along the way. He rates MolarPlus above the rest, and his first reason is that it is user friendly for him and for his team.',
      'The second is the support. When something comes up, he says, it is resolved within 24 hours. He now recommends MolarPlus to others.',
    ],
    source: 'His video in Hindi, received 21 September 2026',
  },
];

const isDev = process.env.NODE_ENV !== 'production';

/** What the page shows. Held stories appear in local preview only. */
export const STORIES: ReadonlyArray<Story> = ALL.filter((s) => isDev || !s.hold);
