'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoArrowBack,
  IoArrowForward,
  IoArrowUpOutline,
  IoCloseOutline,
  IoGridOutline,
  IoAlbumsOutline,
  IoPlayCircleOutline,
} from 'react-icons/io5';
import {
  FEATURED_WORK,
  WORK_CATEGORIES,
  WorkCategory,
  WorkItem,
} from '@/app/data/work';

const CurvedGallery3D = dynamic(() => import('./CurvedGallery3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[360px] sm:h-[430px] lg:h-[480px] flex items-center justify-center">
      <div className="w-[82vw] max-w-[540px] sm:w-[500px] lg:w-[556px] aspect-[3.32/2.04] border border-white/15 bg-alpine-pine/50 animate-pulse" />
    </div>
  ),
});

interface WorkShowcaseProps {
  standalone?: boolean;
}

const WorkShowcase: React.FC<WorkShowcaseProps> = ({ standalone = false }) => {
  const [category, setCategory] = useState<WorkCategory>('all');
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerItem, setDrawerItem] = useState<WorkItem | null>(null);
  const closeDrawerRef = useRef<HTMLButtonElement>(null);

  const filteredWork =
    category === 'all'
      ? FEATURED_WORK
      : FEATURED_WORK.filter(
          (item) =>
            item.category === category ||
            item.extraCategories?.includes(category)
        );

  const safeIndex = Math.min(activeIndex, Math.max(filteredWork.length - 1, 0));
  const activeWork = filteredWork[safeIndex] ?? FEATURED_WORK[0];

  const handleCategoryChange = (nextCategory: WorkCategory) => {
    setCategory(nextCategory);
    setActiveIndex(0);
  };

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === 0 ? filteredWork.length - 1 : prev - 1
    );
  }, [filteredWork.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === filteredWork.length - 1 ? 0 : prev + 1
    );
  }, [filteredWork.length]);

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (viewMode !== 'carousel' || drawerItem || filteredWork.length <= 1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  useEffect(() => {
    if (!drawerItem) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeDrawerRef.current?.focus();
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
      previouslyFocused?.focus();
    };
  }, [drawerItem]);

  return (
    <section
      id="work"
      aria-labelledby="work-showcase-heading"
      className={`relative overflow-hidden bg-alpine-obsidian ${
        standalone ? 'min-h-screen pt-28 pb-24' : 'py-24 md:py-32 border-t border-white/[0.08]'
      }`}
    >
      {/* Blurred golden-hour mountain backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/oscar-mountains.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center scale-110 blur-2xl opacity-45 saturate-[0.95]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-alpine-obsidian via-alpine-obsidian/65 to-alpine-obsidian" />
        <div
          aria-hidden="true"
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[420px] rounded-full bg-alpine-gold/[0.12] blur-[130px]"
        />
        <div className="absolute inset-0 alpine-grain opacity-[0.14] mix-blend-overlay" />
      </div>

      <div className="relative z-10">
        {/* Top bar: Kicker + Filter Tabs + View Switcher */}
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 flex flex-col items-center text-center gap-6 mb-8 md:mb-10">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-alpine-gold">
              Selected Work &amp; Case Studies · 2024 to 2026
            </p>
            {standalone ? (
              <h1
                id="work-showcase-heading"
                className="text-3xl md:text-5xl font-semibold tracking-tight text-alpine-cream"
              >
                Web builds, email systems &amp; internal tooling.
              </h1>
            ) : (
              <h2
                id="work-showcase-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-alpine-cream"
              >
                Case studies, client builds &amp; lifecycle systems
              </h2>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center justify-center gap-1 sm:gap-2"
            >
              {WORK_CATEGORIES.map((tab) => {
                const isSelected = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(tab.id)}
                    className={`relative px-3.5 py-1.5 text-sm tracking-tight transition-colors duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold ${
                      isSelected
                        ? 'text-alpine-cream font-semibold'
                        : 'text-alpine-cream/75 hover:text-alpine-cream'
                    }`}
                  >
                    {tab.label}
                    {isSelected && (
                      <motion.span
                        layoutId="work-filter-pill"
                        className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-alpine-gold"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span aria-hidden="true" className="hidden sm:inline-block h-4 w-[1px] bg-white/20" />

            {/* View mode switcher (Carousel vs Grid) */}
            <div
              role="group"
              aria-label="Project layout view"
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] p-1 backdrop-blur-md"
            >
              <button
                type="button"
                aria-label="3D carousel view"
                aria-pressed={viewMode === 'carousel'}
                onClick={() => setViewMode('carousel')}
                className={`p-1.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold ${
                  viewMode === 'carousel'
                    ? 'bg-alpine-cream text-alpine-obsidian'
                    : 'text-alpine-cream/80 hover:text-alpine-cream'
                }`}
              >
                <IoAlbumsOutline aria-hidden="true" className="text-base" />
              </button>
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold ${
                  viewMode === 'grid'
                    ? 'bg-alpine-cream text-alpine-obsidian'
                    : 'text-alpine-cream/80 hover:text-alpine-cream'
                }`}
              >
                <IoGridOutline aria-hidden="true" className="text-base" />
              </button>
            </div>
          </div>
        </div>

        {/* CAROUSEL VIEW */}
        {viewMode === 'carousel' ? (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Project showcase carousel"
            onKeyDown={handleCarouselKeyDown}
            className="flex flex-col items-center"
          >
            <div className="w-full">
              <CurvedGallery3D
                items={filteredWork}
                activeIndex={safeIndex}
                onChangeIndex={setActiveIndex}
                onOpenActive={() => setDrawerItem(activeWork)}
              />
            </div>

            {/* Accessible Controls + Verified Counter (e.g. 01 / 09) */}
            {filteredWork.length > 1 && (
              <div className="w-full max-w-xl mx-auto px-6 flex items-center justify-between gap-3 mt-4">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/20 bg-white/[0.04] text-xs font-mono uppercase tracking-[0.14em] text-alpine-cream hover:border-alpine-gold hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
                >
                  <IoArrowBack aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                  <span
                    aria-live="polite"
                    className="font-mono text-xs text-alpine-cream"
                  >
                    <span className="text-alpine-gold font-medium">
                      {String(safeIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="text-alpine-mist mx-1">/</span>
                    <span className="text-alpine-mist">
                      {String(filteredWork.length).padStart(2, '0')}
                    </span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    {filteredWork.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Show project ${idx + 1} of ${filteredWork.length}: ${item.title}`}
                        aria-current={idx === safeIndex ? 'true' : undefined}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold ${
                          idx === safeIndex
                            ? 'w-7 bg-alpine-gold'
                            : 'w-2 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/20 bg-white/[0.04] text-xs font-mono uppercase tracking-[0.14em] text-alpine-cream hover:border-alpine-gold hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
                >
                  <span className="hidden sm:inline">Next</span>
                  <IoArrowForward aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Active Project Summary & Structured Metadata */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeWork.id}-meta`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-3xl mx-auto px-6 text-center mt-8 space-y-6"
              >
                <div className="space-y-1.5">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-alpine-cream">
                    {activeWork.title}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-alpine-goldLight">
                    {activeWork.subtitle} · {activeWork.year}
                  </p>
                </div>

                <p className="text-lg sm:text-xl text-alpine-cream/95 leading-relaxed font-normal max-w-2xl mx-auto">
                  {activeWork.hook}
                </p>

                <p className="text-sm sm:text-base text-alpine-mist leading-relaxed max-w-2xl mx-auto">
                  {activeWork.summary}
                </p>

                {/* Metadata Strip */}
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-white/10 text-left">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Client / Brand
                    </dt>
                    <dd className="mt-1 text-xs sm:text-sm font-medium text-alpine-cream">
                      {activeWork.client}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Work
                    </dt>
                    <dd className="mt-1 text-xs sm:text-sm font-medium text-alpine-cream">
                      {activeWork.work}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Role
                    </dt>
                    <dd className="mt-1 text-xs sm:text-sm font-medium text-alpine-cream">
                      {activeWork.role}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Outcome
                    </dt>
                    <dd className="mt-1 text-xs sm:text-sm font-medium text-alpine-goldLight">
                      {activeWork.impact}
                    </dd>
                  </div>
                </dl>

                {/* Action Row */}
                <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setDrawerItem(activeWork)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-alpine-cream text-alpine-obsidian text-sm font-semibold hover:bg-alpine-gold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
                  >
                    <IoPlayCircleOutline aria-hidden="true" className="text-lg" />
                    <span>Project presentation</span>
                  </button>

                  {activeWork.caseStudyUrl && (
                    <Link
                      href={activeWork.caseStudyUrl}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
                    >
                      <span>Read full case study</span>
                      <IoArrowForward aria-hidden="true" />
                    </Link>
                  )}

                  {activeWork.liveUrl && (
                    <a
                      href={activeWork.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/25 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
                    >
                      <span>Visit live site</span>
                      <IoArrowUpOutline aria-hidden="true" className="rotate-45 text-sm" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* KEYBOARD-ACCESSIBLE EDITORIAL GRID VIEW */
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredWork.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col justify-between bg-alpine-pine/85 border border-white/12 hover:border-alpine-gold/50 transition-all duration-300 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setDrawerItem(item)}
                  aria-label={`Open project walkthrough for ${item.title}`}
                  className="flex flex-col justify-between flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-alpine-gold"
                >
                  <div className="w-full">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-alpine-obsidian">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-alpine-obsidian/70 via-transparent to-transparent"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-alpine-obsidian/85 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.16em] text-alpine-cream">
                        {item.categoryLabel}
                      </span>
                      <span className="absolute top-3 right-3 font-mono text-[11px] text-alpine-goldLight bg-alpine-obsidian/85 px-2 py-0.5 rounded-full">
                        {item.year}
                      </span>
                    </div>

                    <div className="p-6 space-y-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-goldLight">
                        {item.client}
                      </p>
                      <h3 className="text-xl font-semibold tracking-tight text-alpine-cream group-hover:text-alpine-goldLight transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-alpine-mist leading-relaxed">
                        {item.hook}
                      </p>
                    </div>
                  </div>

                  <div className="w-full px-6 py-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-alpine-cream/85 group-hover:text-alpine-gold transition-colors">
                    <span>Open walkthrough</span>
                    <IoArrowForward
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Presentation Slide-Over Drawer */}
      <AnimatePresence>
        {drawerItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${drawerItem.title} project presentation`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerItem(null)}
            className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-md flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl h-full bg-alpine-pine border-l border-white/10 overflow-y-auto px-6 sm:px-10 py-8 flex flex-col justify-between"
            >
              <div className="space-y-8">
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-gold">
                      Project Presentation · {drawerItem.year}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-alpine-cream mt-1">
                      {drawerItem.title}
                    </h3>
                    <p className="text-sm text-alpine-mist mt-1">
                      {drawerItem.subtitle}
                    </p>
                  </div>
                  <button
                    ref={closeDrawerRef}
                    type="button"
                    aria-label="Close presentation"
                    onClick={() => setDrawerItem(null)}
                    className="p-2.5 rounded-full border border-white/25 text-alpine-cream hover:border-alpine-gold hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
                  >
                    <IoCloseOutline className="text-xl" />
                  </button>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-alpine-obsidian">
                  <Image
                    src={drawerItem.image}
                    alt={drawerItem.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <p className="text-xl font-medium text-alpine-cream leading-snug">
                    {drawerItem.hook}
                  </p>
                  <p className="text-sm sm:text-base text-alpine-mist leading-relaxed">
                    {drawerItem.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-gold">
                    How I built it
                  </p>
                  <ul className="space-y-3">
                    {drawerItem.walkthrough.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3.5 text-sm text-alpine-cream/90 leading-relaxed"
                      >
                        <span className="font-mono text-xs text-alpine-gold pt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {drawerItem.previewGallery && (
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-gold">
                      Selected Creatives &amp; Sends
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {drawerItem.previewGallery.map((media) => (
                        <div
                          key={media.src}
                          className="rounded border border-white/10 bg-alpine-obsidian p-2 space-y-2"
                        >
                          <div className="relative h-44 w-full overflow-hidden rounded-sm bg-black/40">
                            <Image
                              src={media.src}
                              alt={media.alt ?? media.caption}
                              fill
                              unoptimized={media.src.endsWith('.gif')}
                              sizes="200px"
                              className="object-contain"
                            />
                          </div>
                          <p className="font-mono text-[10px] text-alpine-mist text-center">
                            {media.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <dl className="grid grid-cols-2 gap-4 py-5 border-y border-white/10">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Client / Brand
                    </dt>
                    <dd className="mt-1 text-sm text-alpine-cream">
                      {drawerItem.client}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Role
                    </dt>
                    <dd className="mt-1 text-sm text-alpine-cream">
                      {drawerItem.role}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Work
                    </dt>
                    <dd className="mt-1 text-sm text-alpine-cream">
                      {drawerItem.work}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Outcome
                    </dt>
                    <dd className="mt-1 text-sm text-alpine-goldLight">
                      {drawerItem.impact}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-2">
                  {drawerItem.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-white/12 bg-white/[0.04] font-mono text-[11px] text-alpine-cream/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center gap-3">
                {drawerItem.caseStudyUrl && (
                  <Link
                    href={drawerItem.caseStudyUrl}
                    onClick={() => setDrawerItem(null)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-alpine-cream text-alpine-obsidian text-sm font-semibold hover:bg-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
                  >
                    <span>Open full case study</span>
                    <IoArrowForward aria-hidden="true" />
                  </Link>
                )}
                {drawerItem.liveUrl && (
                  <a
                    href={drawerItem.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      drawerItem.caseStudyUrl
                        ? 'inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold'
                        : 'inline-flex items-center gap-2 px-5 py-3 rounded-full bg-alpine-cream text-alpine-obsidian text-sm font-semibold hover:bg-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold'
                    }
                  >
                    <span>Visit live site</span>
                    <IoArrowUpOutline aria-hidden="true" className="rotate-45" />
                  </a>
                )}
                {drawerItem.githubUrl && (
                  <a
                    href={drawerItem.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
                  >
                    <span>Source code</span>
                    <IoArrowUpOutline aria-hidden="true" className="rotate-45" />
                  </a>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WorkShowcase;
