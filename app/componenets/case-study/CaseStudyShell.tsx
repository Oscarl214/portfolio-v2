'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoArrowBack,
  IoArrowForward,
  IoArrowUpOutline,
  IoCloseOutline,
  IoExpandOutline,
} from 'react-icons/io5';

export interface CaseStudyMeta {
  label: string;
  value: string;
}

export interface CaseStudySection {
  eyebrow: string;
  title: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  cards?: { title: string; body: string }[];
  callout?: { title: string; body: string; items?: string[] };
  customContent?: React.ReactNode;
}

export interface CaseStudyGalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseStudyShellProps {
  kicker: string;
  year: string;
  title: string;
  hook: string;
  meta: CaseStudyMeta[];
  heroImage?: { src: string; alt: string };
  customHero?: React.ReactNode;
  sections: CaseStudySection[];
  galleryTitle?: string;
  galleryIntro?: string;
  gallery?: CaseStudyGalleryItem[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  nextProject?: { title: string; subtitle: string; href: string };
}

const CaseStudyShell: React.FC<CaseStudyShellProps> = ({
  kicker,
  year,
  title,
  hook,
  meta,
  heroImage,
  customHero,
  sections,
  galleryTitle,
  galleryIntro,
  gallery,
  stack,
  liveUrl,
  githubUrl,
  nextProject,
}) => {
  const [lightboxItem, setLightboxItem] = useState<CaseStudyGalleryItem | null>(
    null
  );
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
      previouslyFocused?.focus();
    };
  }, [lightboxItem]);
  return (
    <article className="min-h-screen bg-alpine-obsidian text-alpine-cream">
      {/* Dark Alpine Editorial Header */}
      <header className="relative pt-32 pb-16 md:pb-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[360px] rounded-full bg-alpine-gold/[0.08] blur-[120px]"
        />
        <div className="relative max-w-[1160px] mx-auto px-6 md:px-10 space-y-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-alpine-gold hover:text-alpine-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian rounded-sm"
            >
              <IoArrowBack />
              <span>All Work</span>
            </Link>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-alpine-mist">
              {kicker} · {year}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 max-w-4xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-alpine-cream leading-[1.03]">
              {title}
            </h1>
            <p className="text-xl sm:text-2xl text-alpine-cream/85 font-normal leading-snug">
              {hook}
            </p>
            {(liveUrl || githubUrl) && (
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-alpine-cream text-alpine-obsidian text-sm font-semibold hover:bg-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
                  >
                    <span>Visit live site</span>
                    <IoArrowUpOutline className="rotate-45" />
                  </a>
                )}
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
                  >
                    <span>Source code</span>
                    <IoArrowUpOutline className="rotate-45" />
                  </a>
                )}
              </div>
            )}
          </motion.div>

          {/* Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-white/10">
            {meta.map((item) => (
              <div key={item.label}>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                  {item.label}
                </span>
                <span className="mt-1.5 block text-sm font-medium text-alpine-cream">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Hero Visual */}
          {customHero ? (
            <div>{customHero}</div>
          ) : heroImage ? (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-white/10 bg-alpine-pine">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                sizes="(max-width: 1160px) 100vw, 1160px"
                className="object-cover"
              />
            </div>
          ) : null}
        </div>
      </header>

      {/* Warm Parchment Narrative Body */}
      <div className="bg-alpine-cream text-alpine-ink py-20 md:py-28">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10 space-y-20">
          {sections.map((section, idx) => (
            <section
              key={`${section.eyebrow}-${section.title}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 first:pt-0 border-t first:border-t-0 border-alpine-ink/15"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono text-xs font-medium text-martech-700">
                  {String(idx + 1).padStart(2, '0')} · {section.eyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-alpine-ink leading-tight">
                  {section.title}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-6">
                {section.paragraphs?.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base sm:text-[17px] text-alpine-ink/85 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-3.5 pt-1">
                    {section.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-base text-alpine-ink/85 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-martech-700 shrink-0"
                        />
                        <span>
                          {b.label && (
                            <strong className="font-semibold text-alpine-ink">
                              {b.label}:{' '}
                            </strong>
                          )}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.cards && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                    {section.cards.map((card) => (
                      <div
                        key={card.title}
                        className="p-6 rounded-sm bg-white/80 border border-alpine-ink/12 space-y-2"
                      >
                        <h3 className="text-base font-semibold text-alpine-ink">
                          {card.title}
                        </h3>
                        <p className="text-sm text-alpine-ink/80 leading-relaxed">
                          {card.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {section.customContent}

                {section.callout && (
                  <div className="p-6 rounded-sm bg-alpine-stone/80 border-l-2 border-martech-700 space-y-2.5">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-alpine-ink">
                      {section.callout.title}
                    </h3>
                    <p className="text-sm text-alpine-ink/85 leading-relaxed">
                      {section.callout.body}
                    </p>
                    {section.callout.items && (
                      <ul className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-alpine-ink/90">
                        {section.callout.items.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-martech-700"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </section>
          ))}

          {/* Stack & Tools */}
          <section className="pt-12 border-t border-alpine-ink/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-martech-700">
                Stack &amp; Tools
              </p>
              <p className="text-sm text-alpine-ink/75 mt-1">
                Platforms and technologies used on this project
              </p>
            </div>
            <div className="flex flex-wrap gap-2 max-w-2xl">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full border border-alpine-ink/15 bg-white/80 font-mono text-xs text-alpine-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Optional Dark Alpine Creative Showcase */}
      {gallery && gallery.length > 0 && (
        <section className="bg-alpine-pine py-20 md:py-24 border-t border-white/10">
          <div className="max-w-[1160px] mx-auto px-6 md:px-10 space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-gold">
                Production Examples
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-alpine-cream">
                {galleryTitle ?? 'Selected Creatives & Builds'}
              </h2>
              {galleryIntro && (
                <p className="text-sm sm:text-base text-alpine-mist leading-relaxed">
                  {galleryIntro}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {gallery.map((item) => (
                <figure
                  key={item.src}
                  className="group rounded-sm border border-white/10 hover:border-alpine-gold/50 bg-alpine-obsidian p-4 space-y-3 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Inspect ${item.caption ?? item.alt} full size`}
                    className="relative block h-80 w-full overflow-hidden rounded-sm bg-black/30 cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      unoptimized={item.src.endsWith('.gif')}
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 p-2 rounded-full bg-alpine-obsidian/80 border border-white/15 text-alpine-cream/85 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
                    >
                      <IoExpandOutline className="text-sm" />
                    </span>
                  </button>
                  {item.caption && (
                    <figcaption className="font-mono text-xs text-alpine-mist text-center leading-relaxed">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Full-Resolution Gallery Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.caption ?? lightboxItem.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[130] bg-black/90 backdrop-blur-md p-4 sm:p-8 flex flex-col items-center justify-center gap-4"
          >
            <div className="w-full max-w-6xl flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-alpine-goldLight truncate">
                {lightboxItem.caption ?? lightboxItem.alt}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close full-size preview"
                onClick={() => setLightboxItem(null)}
                className="p-2 rounded-full border border-white/25 text-alpine-cream hover:border-alpine-gold hover:text-alpine-gold transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
              >
                <IoCloseOutline className="text-xl" />
              </button>
            </div>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl max-h-[82vh] overflow-auto rounded-sm border border-white/15 bg-alpine-obsidian p-3 flex items-start justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="max-w-full h-auto rounded-sm"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next Project Strip */}
      {nextProject && (
        <section className="bg-alpine-obsidian border-t border-white/10">
          <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-14">
            <Link
              href={nextProject.href}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-4 focus-visible:ring-offset-alpine-obsidian rounded-sm"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-gold">
                  Next Case Study
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-alpine-cream group-hover:text-alpine-goldLight transition-colors mt-1">
                  {nextProject.title}
                </h3>
                <p className="text-sm text-alpine-mist mt-0.5">
                  {nextProject.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-alpine-cream group-hover:border-alpine-gold group-hover:text-alpine-gold transition-colors self-start sm:self-auto">
                <span>Read next</span>
                <IoArrowForward className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </section>
      )}
    </article>
  );
};

export default CaseStudyShell;
