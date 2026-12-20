'use client';

import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { colors } from '@/lib/seo';
import { trackVideoPlayed } from '@/analytics/track';
import type { StoryVideo } from '@/lib/stories';

/**
 * A portrait clinic video. Nothing but the still is downloaded until someone
 * presses play, so several videos on one page cost nothing up front.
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

  const start = () => {
    setStarted(true);
    trackVideoPlayed(slug);
    void ref.current?.play().catch(() => undefined);
    ref.current?.focus();
  };

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-gray-100">
      <video
        ref={ref}
        src={video.src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        tabIndex={started ? 0 : -1}
        aria-label={`${name} on using MolarPlus`}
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
