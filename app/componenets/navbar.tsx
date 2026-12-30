'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { IoArrowUpOutline, IoMenuOutline, IoCloseOutline } from 'react-icons/io5';

const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Story', href: '/story' },
  { label: 'Contact', href: '/contact' },
];

const Navigation = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isStoryLight = pathname === '/story' && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'bg-alpine-obsidian/85 backdrop-blur-xl border-b border-white/[0.08] py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Left: Wordmark */}
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
          >
            <span
              className={`text-sm md:text-[15px] font-semibold tracking-tight transition-colors ${
                isStoryLight ? 'text-alpine-ink' : 'text-alpine-cream'
              }`}
            >
              Oscar Leal
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-alpine-gold transition-transform duration-300 group-hover:scale-125"
            />
            <span
              className={`hidden lg:inline-block font-mono text-[11px] uppercase tracking-[0.18em] ${
                isStoryLight ? 'text-alpine-ink/75' : 'text-alpine-cream/80'
              }`}
            >
              Marketing Technology
            </span>
          </Link>

          {/* Right: Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === '/work' &&
                  (pathname?.startsWith('/work') ||
                    pathname?.startsWith('/projects') ||
                    pathname?.startsWith('/martech')));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative text-sm tracking-tight transition-colors duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian ${
                    active
                      ? isStoryLight
                        ? 'text-martech-700 font-semibold'
                        : 'text-alpine-gold font-medium'
                      : isStoryLight
                      ? 'text-alpine-ink/85 hover:text-alpine-ink'
                      : 'text-alpine-cream/85 hover:text-alpine-cream'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute -bottom-1.5 left-0 right-0 h-[1.5px] ${
                        isStoryLight ? 'bg-martech-700' : 'bg-alpine-gold'
                      }`}
                    />
                  )}
                </Link>
              );
            })}

            <a
              href="/OscarLealResume2026V2.pdf"
              download="OscarLealResume2026V2.pdf"
              className={`inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] px-3.5 py-2 rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian ${
                isStoryLight
                  ? 'border-alpine-ink/30 text-alpine-ink hover:bg-alpine-ink hover:text-alpine-cream'
                  : 'border-white/25 text-alpine-cream hover:border-alpine-gold hover:text-alpine-gold'
              }`}
            >
              <span>Resume</span>
              <IoArrowUpOutline aria-hidden="true" className="rotate-45 text-xs" />
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold ${
              isStoryLight
                ? 'border-alpine-ink/30 text-alpine-ink'
                : 'border-white/25 text-alpine-cream bg-alpine-obsidian/50 backdrop-blur-md'
            }`}
          >
            {mobileOpen ? (
              <IoCloseOutline className="text-xl" />
            ) : (
              <IoMenuOutline className="text-xl" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[95] bg-alpine-obsidian/98 backdrop-blur-2xl flex flex-col justify-between px-8 pt-28 pb-12 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-gold">
                Navigation
              </p>
              <Link
                href="/"
                className="text-4xl font-semibold tracking-tight text-alpine-cream hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-4xl font-semibold tracking-tight text-alpine-cream hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="/OscarLealResume2026V2.pdf"
                download="OscarLealResume2026V2.pdf"
                className="inline-flex items-center gap-2 text-2xl font-serif italic text-alpine-gold mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
              >
                Download Resume ↗
              </a>
            </div>

            <div className="border-t border-white/10 pt-6 flex items-center justify-between text-xs font-mono text-alpine-mist">
              <span>DALLAS, TEXAS</span>
              <div className="flex gap-5">
                <a
                  href="https://www.linkedin.com/in/oscar-l-8371a512a/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Oscarl214"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
