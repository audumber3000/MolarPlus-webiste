import { colors } from '@/lib/seo';
import StoryVideoPlayer from '@/components/StoryVideoPlayer';
import type { DraftStory, Story } from '@/lib/stories';

/** One clinic's story: portrait video or photo on one side, the story on the other. */
export default function ClinicStory({ story, flip }: { story: Story; flip: boolean }) {
  return (
    <article
      id={story.slug}
      className={`grid scroll-mt-28 items-center gap-10 md:gap-14 lg:gap-20 ${
        flip ? 'md:grid-cols-[1fr_minmax(0,22rem)]' : 'md:grid-cols-[minmax(0,22rem)_1fr]'
      }`}
    >
      <div className={`mx-auto w-full max-w-[22rem] ${flip ? 'md:order-2' : ''}`}>
        {story.video ? (
          <StoryVideoPlayer
            video={story.video}
            poster={story.photo}
            name={story.name}
            slug={story.slug}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={story.photo}
            alt={`${story.name} at ${story.clinic}`}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />
        )}
      </div>

      <div className="max-w-xl">
        <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#1a1c4b] md:text-4xl">
          {story.headline}
        </h2>

        <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
          {story.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <figure className="mt-8 border-l-4 pl-6" style={{ borderColor: colors.secondary }}>
          <blockquote className="text-xl font-semibold leading-snug text-[#1a1c4b]">
            “{story.quote}”
          </blockquote>
          {story.quoteTranslatedFrom && (
            <p className="mt-2 text-sm text-gray-500">Translated from {story.quoteTranslatedFrom}</p>
          )}
          <figcaption className="mt-5">
            <div className="font-bold text-[#1a1c4b]">{story.name}</div>
            <div className="text-[15px] text-gray-600">
              {story.clinic}, {story.place}
            </div>
            {story.experience && (
              <div className="text-[15px] text-gray-500">{story.experience}</div>
            )}
          </figcaption>
        </figure>
      </div>
    </article>
  );
}

/** Local preview only: shows where the next story goes. Never in the built site. */
export function DraftSlot({ draft, flip }: { draft: DraftStory; flip: boolean }) {
  const isVideo = draft.kind === 'video';
  return (
    <div
      className={`grid items-center gap-10 md:gap-14 lg:gap-20 ${
        flip ? 'md:grid-cols-[1fr_minmax(0,22rem)]' : 'md:grid-cols-[minmax(0,22rem)_1fr]'
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-[22rem] items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 text-sm text-gray-500 ${
          isVideo ? 'aspect-[9/16]' : 'aspect-[4/5]'
        } ${flip ? 'md:order-2' : ''}`}
      >
        {isVideo ? 'Video goes here' : 'Photo goes here'}
      </div>
      <div className="max-w-xl">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-400">
          {isVideo ? 'Next video story' : 'Next photo story'}
        </h2>
        <p className="mt-4 text-lg text-gray-500">
          Needs the doctor’s name, clinic, city and what they said. Visitors do not see this slot.
          Fill it in lib/stories.ts.
        </p>
      </div>
    </div>
  );
}
