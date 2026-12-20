'use client';

import React, { useState, useEffect, useCallback } from 'react';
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

  useEffect(() => {
    if (viewMode !== 'carousel' || drawerItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, drawerItem, goNext, goPrev]);

  useEffect(() => {
    if (!drawerItem) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
    };
  }, [drawerItem]);

  return (
    <section
      id="work"
      className={`relative overflow-hidden bg-alpine-obsidian ${
        standalone ? 'min-h-screen pt-28 pb-24' : 'py-24 md:py-32'
      }`}
    >
      {/* Blurred golden-hour mountain backdrop mirroring pivenilya.com/portfolio */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/oscar-mountains.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center scale-110 blur-2xl opacity-50 saturate-[0.95]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-alpine-obsidian via-alpine-obsidian/55 to-alpine-obsidian" />
        <div
          aria-hidden="true"
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[420px] rounded-full bg-alpine-gold/[0.12] blur-[130px]"
        />
        <div className="absolute inset-0 alpine-grain opacity-[0.14] mix-blend-overlay" />
      </div>

      <div className="relative z-10">
        {/* Top editorial bar: Kicker + Filter Tabs + View Switcher */}
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 flex flex-col items-center text-center gap-6 mb-8 md:mb-10">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-alpine-gold">
              Selected Work · 2024 to 2026
            </p>
            {standalone && (
              <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-alpine-cream">
                Web platforms, lifecycle systems &amp; tooling.
              </h1>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap items-center justify-center gap-1 sm:gap-2"
            >
              {WORK_CATEGORIES.map((tab) => {
                const isSelected = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(tab.id)}
                    className={`relative px-3.5 py-1.5 text-sm tracking-tight transition-colors duration-300 ${
                      isSelected
                        ? 'text-alpine-cream font-semibold'
                        : 'text-alpine-cream/45 hover:text-alpine-cream/80'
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

            <span className="hidden sm:inline-block h-4 w-[1px] bg-white/15" />

            {/* View mode switcher (3D Showcase vs Grid) */}
            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md">
              <button
                type="button"
                aria-label="3D curved showcase view"
                onClick={() => setViewMode('carousel')}
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === 'carousel'
                    ? 'bg-alpine-cream text-alpine-obsidian'
                    : 'text-alpine-cream/60 hover:text-alpine-cream'
                }`}
              >
                <IoAlbumsOutline className="text-base" />
              </button>
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-alpine-cream text-alpine-obsidian'
                    : 'text-alpine-cream/60 hover:text-alpine-cream'
                }`}
              >
                <IoGridOutline className="text-base" />
              </button>
            </div>
          </div>
        </div>

        {/* FULL-BLEED 3D CURVED WEBGL SHOWCASE VIEW */}
        {viewMode === 'carousel' ? (
          <div className="flex flex-col items-center">
            <div className="w-full">
              <CurvedGallery3D
                items={filteredWork}
                activeIndex={safeIndex}
                onChangeIndex={setActiveIndex}
                onOpenActive={() => setDrawerItem(activeWork)}
              />
            </div>

            {/* Clean Controls + Counter */}
            {filteredWork.length > 1 && (
              <div className="w-full max-w-xl mx-auto px-6 flex items-center justify-between mt-4">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-[0.14em] text-alpine-cream/80 hover:border-alpine-gold hover:text-alpine-gold transition-colors"
                >
                  <IoArrowBack />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-alpine-gold">
                    {String(safeIndex + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {filteredWork.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Select ${item.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          idx === safeIndex
                            ? 'w-7 bg-alpine-gold'
                            : 'w-2 bg-white/20 hover:bg-white/45'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs text-alpine-mist">
                    {String(filteredWork.length).padStart(2, '0')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-[0.14em] text-alpine-cream/80 hover:border-alpine-gold hover:text-alpine-gold transition-colors"
                >
                  <span className="hidden sm:inline">Next</span>
                  <IoArrowForward />
                </button>
              </div>
            )}

            {/* Active Project Editorial Summary & Structured Metadata */}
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
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-alpine-cream">
                    {activeWork.title}
                  </h2>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-alpine-gold/90">
                    {activeWork.subtitle} · {activeWork.year}
                  </p>
                </div>

                <p className="text-lg sm:text-xl text-alpine-cream/90 leading-relaxed font-normal max-w-2xl mx-auto">
                  {activeWork.hook}
                </p>

                <p className="text-sm sm:text-base text-alpine-mist leading-relaxed max-w-2xl mx-auto">
                  {activeWork.summary}
                </p>

                {/* Metadata Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-white/10 text-left">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Client
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-medium text-alpine-cream">
                      {activeWork.client}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Work
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-medium text-alpine-cream">
                      {activeWork.work}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Role
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-medium text-alpine-cream">
                      {activeWork.role}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Outcome
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-medium text-alpine-goldLight">
                      {activeWork.impact}
                    </span>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setDrawerItem(activeWork)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-alpine-cream text-alpine-obsidian text-sm font-semibold hover:bg-alpine-gold transition-colors duration-300"
                  >
                    <IoPlayCircleOutline className="text-lg" />
                    <span>Project presentation</span>
                  </button>

                  {activeWork.caseStudyUrl && (
                    <Link
                      href={activeWork.caseStudyUrl}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors duration-300"
                    >
                      <span>Read full case study</span>
                      <IoArrowForward />
                    </Link>
                  )}

                  {activeWork.liveUrl && (
                    <a
                      href={activeWork.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/20 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors duration-300"
                    >
                      <span>Visit live site</span>
                      <IoArrowUpOutline className="rotate-45 text-sm" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* EDITORIAL GRID VIEW */
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredWork.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setDrawerItem(item)}
                className="group relative flex flex-col justify-between bg-alpine-pine/80 border border-white/10 hover:border-alpine-gold/50 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-alpine-obsidian">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-alpine-obsidian/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-alpine-obsidian/75 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.16em] text-alpine-cream">
                      {item.categoryLabel}
                    </span>
                    <span className="absolute top-3 right-3 font-mono text-[11px] text-alpine-gold bg-alpine-obsidian/70 px-2 py-0.5 rounded-full">
                      {item.year}
                    </span>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-gold/85">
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

                <div className="px-6 py-4 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-alpine-cream/70 group-hover:text-alpine-gold transition-colors">
                  <span>Open walkthrough</span>
                  <IoArrowForward className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Presentation Slide-Over Drawer */}
      <AnimatePresence>
        {drawerItem && (
          <motion.div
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
                    type="button"
                    aria-label="Close presentation"
                    onClick={() => setDrawerItem(null)}
                    className="p-2.5 rounded-full border border-white/15 text-alpine-cream/80 hover:border-alpine-gold hover:text-alpine-gold transition-colors"
                  >
                    <IoCloseOutline className="text-xl" />
                  </button>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-alpine-obsidian">
                  <Image
                    src={drawerItem.image}
                    alt={drawerItem.title}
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
                    How I approached it
                  </p>
                  <ul className="space-y-3">
                    {drawerItem.walkthrough.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3.5 text-sm text-alpine-cream/85 leading-relaxed"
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
                              alt={media.caption}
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

                <div className="grid grid-cols-2 gap-4 py-5 border-y border-white/10">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Client
                    </span>
                    <span className="mt-1 block text-sm text-alpine-cream">
                      {drawerItem.client}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Role
                    </span>
                    <span className="mt-1 block text-sm text-alpine-cream">
                      {drawerItem.role}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Work
                    </span>
                    <span className="mt-1 block text-sm text-alpine-cream">
                      {drawerItem.work}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-mist">
                      Outcome
                    </span>
                    <span className="mt-1 block text-sm text-alpine-goldLight">
                      {drawerItem.impact}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {drawerItem.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] font-mono text-[11px] text-alpine-cream/80"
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
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-alpine-cream text-alpine-obsidian text-sm font-semibold hover:bg-alpine-gold transition-colors"
                  >
                    <span>Open full case study</span>
                    <IoArrowForward />
                  </Link>
                )}
                {drawerItem.liveUrl && (
                  <a
                    href={drawerItem.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      drawerItem.caseStudyUrl
                        ? 'inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors'
                        : 'inline-flex items-center gap-2 px-5 py-3 rounded-full bg-alpine-cream text-alpine-obsidian text-sm font-semibold hover:bg-alpine-gold transition-colors'
                    }
                  >
                    <span>Visit live site</span>
                    <IoArrowUpOutline className="rotate-45" />
                  </a>
                )}
                {drawerItem.githubUrl && (
                  <a
                    href={drawerItem.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors"
                  >
                    <span>Source code</span>
                    <IoArrowUpOutline className="rotate-45" />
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
