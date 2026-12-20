'use client';

import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { colors } from '@/lib/seo';
import { trackVideoPlayed } from '@/analytics/track';
import type { StoryVideo } from '@/lib/stories';

/**
 * A portrait clinic video, from YouTube when the story has a `youtubeId` and
 * from our own copy until then. Only the still loads with the page. YouTube's
 * player (and its cookies) arrive when someone presses play, not before.
 */
export default function StoryVideoPlayer({
  video,
  poster,
  name,
  slug,
}: {
  video: StoryVideo;
  poster: string;
  name: string;
  slug: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const onYouTube = video.youtubeId !== '';
  const label = `${name} on using MolarPlus`;

  const start = () => {
    setStarted(true);
    trackVideoPlayed(slug);
    void ref.current?.play().catch(() => undefined);
    ref.current?.focus();
  };

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-gray-100">
      {onYouTube ? (
        started ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&playsinline=1&rel=0${
              video.language ? '&cc_load_policy=1&cc_lang_pref=en' : ''
            }`}
            title={label}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover" />
        )
      ) : (
        <video
          ref={ref}
          src={video.src}
          poster={poster}
          preload="none"
          playsInline
          controls={started}
          tabIndex={started ? 0 : -1}
          aria-label={label}
          className="h-full w-full object-cover"
        >
          <track
            kind="subtitles"
            src={video.captions}
            srcLang="en"
            label="English"
            default={Boolean(video.language)}
          />
        </video>
      )}

      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play the video from ${name}, ${video.length}`}
          className="group absolute inset-0 flex items-end p-4 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-indigo-500"
        >
          <span
            className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-semibold transition-colors group-hover:bg-gray-100"
            style={{ color: colors.primary }}
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Watch, {video.length}
            {video.language && (
              <span className="font-medium text-gray-500">{video.language}, with subtitles</span>
            )}
          </span>
        </button>
      )}
    </div>
  );
}
