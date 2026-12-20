'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IoArrowBack } from 'react-icons/io5';
import GalleryData from './photosGallery';

const Gallery = () => {
  return (
    <div className="min-h-screen bg-alpine-obsidian text-alpine-cream pt-32 pb-24">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10 mb-12">
          <div className="space-y-3">
            <Link
              href="/story"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-alpine-gold hover:text-alpine-cream transition-colors"
            >
              <IoArrowBack />
              <span>Back to Story</span>
            </Link>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-alpine-cream">
              Frames &amp; Influences
            </h1>
            <p className="text-alpine-mist max-w-xl text-base leading-relaxed">
              Trails, cities, records, and details outside the IDE that shape how
              I think about pace, taste, and storytelling.
            </p>
          </div>
          <span className="font-mono text-xs text-alpine-mist">
            {String(GalleryData.length + 1).padStart(2, '0')} FRAMES
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <figure className="group relative aspect-[4/5] overflow-hidden bg-alpine-pine border border-white/10">
            <Image
              src="/oscar-mountains.jpg"
              alt="Oscar Leal at Grand Teton National Park"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alpine-obsidian/90 via-alpine-obsidian/40 to-transparent p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-gold">
                00 · Wyoming
              </p>
              <p className="text-base font-medium text-alpine-cream mt-0.5">
                Grand Teton National Park
              </p>
            </figcaption>
          </figure>

          {GalleryData.map((image, idx) => (
            <figure
              key={`${image.src}-${idx}`}
              className="group relative aspect-[4/5] overflow-hidden bg-alpine-pine border border-white/10"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alpine-obsidian/90 via-alpine-obsidian/40 to-transparent p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-gold">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <p className="text-base font-medium text-alpine-cream mt-0.5">
                  {image.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
