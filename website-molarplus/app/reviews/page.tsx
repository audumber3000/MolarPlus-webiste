import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_URL, colors, DEFAULT_OG_IMAGE } from '@/lib/seo';
import { APP_URL } from '@/lib/constants';
import { SignupLink } from '@/components/TrackedCTA';
import ClinicStory, { DraftSlot } from '@/components/ClinicStory';
import { DRAFT_STORIES, STORIES } from '@/lib/stories';

const TITLE = 'MolarPlus Reviews: Dentists on Running Their Clinic With It';
const DESCRIPTION =
  'Dentists talk about using MolarPlus in their own clinics. Watch their videos and read what changed, from patient records to support.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: 'MolarPlus reviews, dental software reviews, dental clinic software testimonials',
  alternates: { canonical: `${SITE_URL}/reviews` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/reviews`,
    images: [DEFAULT_OG_IMAGE],
  },
};

// Videos only. No Review or aggregateRating markup: Google does not accept
// ratings a company publishes about itself (see the note in app/page.tsx).
const videosJsonLd = STORIES.flatMap((s) =>
  s.video
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: `${s.name}, ${s.clinic}, on using MolarPlus`,
          description: s.paragraphs[0],
          thumbnailUrl: `${SITE_URL}${s.photo}`,
          contentUrl: `${SITE_URL}${s.video.src}`,
          uploadDate: `${s.video.added}T00:00:00+05:30`,
          duration: s.video.isoLength,
        },
      ]
    : [],
);

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videosJsonLd) }} />

      <section className="border-b border-gray-100 bg-slate-50/60 pb-16 pt-36">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1a1c4b] sm:text-5xl md:text-6xl">
            Hear it from the dentists who use it.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 md:text-xl">
            Their clinics, their reasons for choosing MolarPlus, and what they think of it now.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-24 px-4 sm:px-6 md:space-y-32 lg:px-8">
          {STORIES.map((story, i) => (
            <ClinicStory key={story.slug} story={story} flip={i % 2 === 1} />
          ))}
          {DRAFT_STORIES.map((draft, i) => (
            <DraftSlot key={draft.slug} draft={draft} flip={(STORIES.length + i) % 2 === 1} />
          ))}
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: colors.dark }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              See how it fits your clinic.
            </h2>
            <p className="mt-4 text-lg text-white/80">7 days of Pro, free. No card needed.</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <SignupLink
              href={`${APP_URL}/signup`}
              location="reviews"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold transition-colors hover:bg-gray-100"
              style={{ color: colors.primary }}
            >
              Start free trial <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </SignupLink>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/40 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Share your story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
