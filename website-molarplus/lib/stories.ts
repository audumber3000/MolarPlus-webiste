/**
 * Clinic stories shown on /reviews. REAL CUSTOMERS ONLY.
 *
 * Every line of a story has to come from the doctor: their video, their
 * message or a call with them. `source` records where, so anyone can check a
 * sentence later. Do not fill a gap with something that sounds likely.
 *
 * A story with `draft: true` shows as an empty slot in `npm run dev` and is
 * left out of the built site, so an unfinished one can never go live.
 *
 * ── Adding a story ────────────────────────────────────────────────────────
 * 1. Put the photo in public/reviews/ (portrait, at least 720px wide).
 * 2. For a video, also add the .mp4 (under 5 MB) and an English .vtt.
 * 3. Fill in a draft below and delete its `draft` line.
 */
export type StoryVideo = {
  src: string;
  /** English subtitles. */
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
  video?: StoryVideo;
  headline: string;
  quote: string;
  /** Set when the quote is our translation, e.g. "Hindi". */
  quoteTranslatedFrom?: string;
  paragraphs: string[];
  source: string;
  draft?: false;
};

export type DraftStory = {
  slug: string;
  draft: true;
  kind: 'video' | 'photo';
};

const ALL: ReadonlyArray<Story | DraftStory> = [
  {
    slug: 'tejas-mutha',
    name: 'Dr. Tejas Mutha',
    clinic: "Dr. Mutha's Dental Care",
    place: 'Pune, Maharashtra',
    experience: '10 years in practice',
    photo: '/reviews/tejas-mutha.jpg',
    video: {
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
    // The edited video is captioned "Dr. Vishal Roa", but he says a different
    // surname himself. First name only until he confirms the spelling.
    slug: 'vishal',
    name: 'Dr. Vishal',
    clinic: 'Vinayak Dental Care',
    place: 'Baloda, Chhattisgarh',
    experience: '10 years in practice',
    photo: '/reviews/vishal.jpg',
    video: {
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
  { slug: 'story-3', draft: true, kind: 'video' },
  { slug: 'story-4', draft: true, kind: 'photo' },
  { slug: 'story-5', draft: true, kind: 'photo' },
];

export const STORIES: ReadonlyArray<Story> = ALL.filter((s): s is Story => !s.draft);

/** Empty slots, for the local preview only. */
export const DRAFT_STORIES: ReadonlyArray<DraftStory> =
  process.env.NODE_ENV === 'production'
    ? []
    : ALL.filter((s): s is DraftStory => s.draft === true);
