'use client';

import React from 'react';
import Link from 'next/link';
import { IoArrowForward, IoArrowUpOutline } from 'react-icons/io5';

const Footer = () => {
  return (
    <footer className="relative bg-alpine-obsidian border-t border-white/[0.08] overflow-hidden">
      {/* Warm alpenglow ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[260px] rounded-full bg-alpine-gold/[0.08] blur-[120px]"
      />

      <div className="relative max-w-[1380px] mx-auto px-6 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-gold">
              Get in touch
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-alpine-cream leading-[1.08]">
              Need someone who connects{' '}
              <span className="font-serif italic font-normal text-alpine-goldLight">
                marketing tools
              </span>{' '}
              and{' '}
              <span className="font-serif italic font-normal text-alpine-goldLight">
                production code
              </span>
              ?
            </h2>
            <p className="text-alpine-mist max-w-xl text-base leading-relaxed">
              I work in Digital Operations at Capital One, with prior experience
              at Abercrombie &amp; Fitch and Oracle, plus direct client
              implementations across email, customer data, and Next.js web tools.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-alpine-cream text-alpine-obsidian text-sm font-semibold hover:bg-alpine-gold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
              >
                <span>Book a conversation</span>
                <IoArrowForward aria-hidden="true" className="text-base" />
              </Link>
              <a
                href="/OscarLealResume2026V2.pdf"
                download="OscarLealResume2026V2.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-alpine-cream text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
              >
                <span>Download resume</span>
                <IoArrowUpOutline aria-hidden="true" className="rotate-45 text-sm" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-12 lg:gap-16 pt-2">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-mist">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-alpine-cream/90">
                <li>
                  <Link
                    href="/"
                    className="hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                  >
                    Selected Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/story"
                    className="hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                  >
                    My Story
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-mist">
                Elsewhere
              </p>
              <ul className="space-y-2.5 text-sm text-alpine-cream/90">
                <li>
                  <a
                    href="https://www.linkedin.com/in/oscar-l-8371a512a/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                  >
                    LinkedIn <span aria-hidden="true" className="text-xs opacity-75">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Oscarl214"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold rounded-sm"
                  >
                    GitHub <span aria-hidden="true" className="text-xs opacity-75">↗</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-alpine-mist">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-alpine-sage" />
            <span>DALLAS, TEXAS · 32.7767° N, 96.7970° W</span>
          </div>
          <p>© {new Date().getFullYear()} Oscar Leal · Marketing Technology Developer.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
