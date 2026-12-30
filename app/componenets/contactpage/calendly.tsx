'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { IoArrowUpOutline } from 'react-icons/io5';

const CALENDLY_BASE_URL = 'https://calendly.com/oscarleal/one-on-one-w-oscar';
const CALENDLY_EMBED_URL = `${CALENDLY_BASE_URL}?hide_event_type_details=1&hide_gdpr_banner=1`;
const CALENDLY_SCRIPT_SRC =
  'https://assets.calendly.com/assets/external/widget.js';

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: Record<string, unknown>;
        utm?: Record<string, unknown>;
        resize?: boolean;
      }) => void;
    };
  }
}

let calendlyScriptPromise: Promise<void> | null = null;

function loadCalendlyScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.Calendly?.initInlineWidget) return Promise.resolve();
  if (calendlyScriptPromise) return calendlyScriptPromise;

  calendlyScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${CALENDLY_SCRIPT_SRC}"]`
    );

    if (existing) {
      if (window.Calendly?.initInlineWidget) {
        resolve();
        return;
      }
      if (existing.dataset.calendlyLoaded === 'true') {
        existing.remove();
      } else {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener(
          'error',
          (err) => {
            calendlyScriptPromise = null;
            reject(err);
          },
          { once: true }
        );
        return;
      }
    }

    const script = document.createElement('script');
    script.src = CALENDLY_SCRIPT_SRC;
    script.async = true;
    script.addEventListener(
      'load',
      () => {
        script.dataset.calendlyLoaded = 'true';
        resolve();
      },
      { once: true }
    );
    script.addEventListener(
      'error',
      (err) => {
        calendlyScriptPromise = null;
        reject(err);
      },
      { once: true }
    );
    document.body.appendChild(script);
  });

  return calendlyScriptPromise;
}

const CalendlyForm = () => {
  const widgetRef = useRef<HTMLDivElement>(null);
  const [embedHeight, setEmbedHeight] = useState<number>(640);
  const [loadFailed, setLoadFailed] = useState<boolean>(false);

  useEffect(() => {
    const container = widgetRef.current;
    if (!container) return;

    let cancelled = false;

    loadCalendlyScript()
      .then(() => {
        if (cancelled || !container) return;
        if (!window.Calendly?.initInlineWidget) {
          setLoadFailed(true);
          return;
        }
        container.innerHTML = '';
        window.Calendly.initInlineWidget({
          url: CALENDLY_EMBED_URL,
          parentElement: container,
          resize: false,
        });
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });

    const handleCalendlyMessage = (event: MessageEvent) => {
      if (
        typeof event.origin === 'string' &&
        !event.origin.includes('calendly.com')
      ) {
        return;
      }
      if (event.data?.event === 'calendly.page_height') {
        const rawHeight = event.data?.payload?.height;
        const parsed = parseInt(String(rawHeight ?? ''), 10);
        if (!Number.isNaN(parsed) && parsed >= 480 && parsed <= 1400) {
          setEmbedHeight(parsed + 16);
        }
      }
    };

    window.addEventListener('message', handleCalendlyMessage);

    return () => {
      cancelled = true;
      window.removeEventListener('message', handleCalendlyMessage);
    };
  }, []);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Personal Context */}
        <div className="lg:col-span-5 min-w-0 space-y-8 lg:sticky lg:top-32">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-gold">
              Contact · Book a 1-on-1
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-alpine-cream leading-[1.05]">
              Let&apos;s talk integrations, email systems, or your team.
            </h1>
            <p className="text-base text-alpine-mist leading-relaxed">
              Grab a slot on my calendar below, or reach out on LinkedIn or
              GitHub. I&apos;m happy to talk about marketing technology roles,
              platform migrations, client implementations, or connecting email,
              customer data, and web tools.
            </p>
          </div>

          {/* Portrait Card */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-white/10">
            <Image
              src="/oscar-mountains.jpg"
              alt="Oscar Leal standing outdoors in front of sunlit mountain peaks"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-[36%_28%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-alpine-obsidian/75 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-alpine-cream/90">
              <span>OSCAR LEAL</span>
              <span className="text-alpine-gold">DALLAS, TX (CST)</span>
            </div>
          </div>

          {/* Direct Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href="https://www.linkedin.com/in/oscar-l-8371a512a/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3.5 rounded-sm border border-white/15 bg-alpine-pine/70 text-sm text-alpine-cream hover:border-alpine-gold hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
            >
              <span>LinkedIn</span>
              <IoArrowUpOutline aria-hidden="true" className="rotate-45" />
            </a>
            <a
              href="https://github.com/Oscarl214"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3.5 rounded-sm border border-white/15 bg-alpine-pine/70 text-sm text-alpine-cream hover:border-alpine-gold hover:text-alpine-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
            >
              <span>GitHub</span>
              <IoArrowUpOutline aria-hidden="true" className="rotate-45" />
            </a>
            <a
              href="/OscarLealResume2026V2.pdf"
              download="OscarLealResume2026V2.pdf"
              className="sm:col-span-2 flex items-center justify-between px-4 py-3.5 rounded-sm border border-alpine-gold/40 bg-alpine-gold/10 text-sm font-medium text-alpine-goldLight hover:bg-alpine-gold hover:text-alpine-obsidian transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
            >
              <span>Download Resume (PDF)</span>
              <IoArrowUpOutline aria-hidden="true" className="rotate-45" />
            </a>
          </div>
        </div>

        {/* Right: Responsive Calendly Embed + Direct Mobile Fallback */}
        <div className="lg:col-span-7 min-w-0 w-full space-y-3">
          <div className="flex items-center justify-between gap-3 px-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-alpine-mist">
              Schedule a 1-on-1
            </p>
            <a
              href={CALENDLY_BASE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-alpine-gold hover:text-alpine-goldLight transition-colors"
            >
              <span>Open in Calendly</span>
              <IoArrowUpOutline className="rotate-45 text-xs" />
            </a>
          </div>

          <div className="w-full overflow-hidden rounded-sm bg-white sm:bg-alpine-cream p-0 sm:p-4 border border-white/15 shadow-2xl">
            {loadFailed ? (
              <div className="p-8 text-center space-y-4 bg-white text-alpine-ink">
                <p className="text-sm text-alpine-ink/80">
                  The inline calendar was blocked by your browser settings. You
                  can book directly on Calendly below.
                </p>
                <a
                  href={CALENDLY_BASE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-alpine-obsidian text-alpine-cream text-sm font-semibold hover:bg-alpine-terracotta transition-colors"
                >
                  <span>Open Calendly Scheduler</span>
                  <IoArrowUpOutline className="rotate-45 text-sm" />
                </a>
              </div>
            ) : (
              <div
                ref={widgetRef}
                data-auto-load="false"
                className="calendly-inline-widget relative w-full min-w-0 overflow-hidden sm:rounded-sm bg-white"
                style={{ height: `${embedHeight}px` }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendlyForm;
