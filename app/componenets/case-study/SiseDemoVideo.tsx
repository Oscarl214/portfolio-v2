'use client';

import React from 'react';

// TODO: Supply a SISE demo video URL (local .mp4 in /public, hosted .mp4, or YouTube/Loom/Vimeo embed URL) to display the demo video slot.
// While null or empty, nothing is rendered on the live page.
export const SISE_DEMO_VIDEO_URL: string | null = null;

interface SiseDemoVideoProps {
  variant?: 'dark' | 'light';
  videoUrl?: string | null;
}

const SiseDemoVideo: React.FC<SiseDemoVideoProps> = ({
  variant = 'dark',
  videoUrl = SISE_DEMO_VIDEO_URL,
}) => {
  const url = typeof videoUrl === 'string' ? videoUrl.trim() : '';
  if (!url) return null;

  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
  const isLight = variant === 'light';

  return (
    <div
      className={`rounded-sm border p-4 sm:p-5 space-y-3 ${
        isLight
          ? 'bg-white/85 border-alpine-ink/15 text-alpine-ink'
          : 'bg-alpine-obsidian/80 border-white/15 text-alpine-cream'
      }`}
    >
      <p
        className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
          isLight ? 'text-martech-700' : 'text-alpine-gold'
        }`}
      >
        Walkthrough Demo
      </p>
      <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-current/10 bg-black">
        {isDirectVideo ? (
          <video
            src={url}
            controls
            playsInline
            preload="metadata"
            aria-label="SISE client implementation walkthrough video"
            className="w-full h-full object-contain"
          />
        ) : (
          <iframe
            src={url}
            title="SISE client implementation walkthrough video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        )}
      </div>
    </div>
  );
};

export default SiseDemoVideo;
