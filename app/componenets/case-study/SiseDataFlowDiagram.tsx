'use client';

import React from 'react';
import { IoArrowDown, IoArrowForward } from 'react-icons/io5';

interface SiseDataFlowDiagramProps {
  /** 'dark' for dark obsidian/pine cards, 'light' for warm cream case study body */
  variant?: 'dark' | 'light';
}

const FLOW_STAGES = [
  {
    step: '01',
    title: 'Capture Surfaces',
    subtitle: 'Bilingual Next.js 16 (EN / ES)',
    items: [
      'Finish-line QR event pages (/photos, /mundial-5k)',
      'Founders 240 tracker (/founders)',
      'Community Run Hub (/run) & waitlist (/[locale])',
    ],
  },
  {
    step: '02',
    title: 'Server API & Middleware',
    subtitle: 'Validation, routing & caching',
    items: [
      '/api/subscribe — E.164 SMS normalization & 409 profile patch',
      '/api/touchpoint & /api/founders-visit — repeat-visit attribution',
      '60s ISR cache (Shopify) & ?go=1 QR redirect (Google Calendar)',
    ],
  },
  {
    step: '03',
    title: 'Connected Platforms',
    subtitle: 'CRM, commerce, schedule & analytics',
    items: [
      'Klaviyo — per-event lists, consent jobs & custom events',
      'Shopify Admin GraphQL — live pre-order count & purchase events',
      'PostHog (opt-in) — consent-gated funnel & CTA attribution',
      'Google Calendar (Apps Script) — live community run schedule',
    ],
  },
  {
    step: '04',
    title: 'Automated Messaging',
    subtitle: '30 HTML emails + 10 SMS/MMS flows',
    items: [
      '10 lifecycle & campaign journeys (Welcome, Cart, Post-Purchase, Restock)',
      'Real-time Shopify purchase suppression exits buyers from promo flows',
      'Consistent EN/ES brand modules from tokenized Figma system',
    ],
  },
];

const SiseDataFlowDiagram: React.FC<SiseDataFlowDiagramProps> = ({
  variant = 'dark',
}) => {
  const isLight = variant === 'light';

  return (
    <figure
      aria-labelledby="sise-data-flow-heading"
      className={`rounded-sm border p-5 sm:p-6 space-y-5 ${
        isLight
          ? 'bg-white/85 border-alpine-ink/15 text-alpine-ink'
          : 'bg-alpine-obsidian/80 border-white/15 text-alpine-cream'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-current/10">
        <div>
          <p
            className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
              isLight ? 'text-martech-700' : 'text-alpine-gold'
            }`}
          >
            System Data Flow
          </p>
          <h4
            id="sise-data-flow-heading"
            className="text-base sm:text-lg font-semibold tracking-tight mt-0.5"
          >
            How SISE connects web capture, customer data, and lifecycle sends
          </h4>
        </div>
        <span
          className={`font-mono text-[11px] ${
            isLight ? 'text-alpine-ink/70' : 'text-alpine-mist'
          }`}
        >
          Next.js → Klaviyo · Shopify · PostHog · Calendar
        </span>
      </div>

      {/* Accessible stage-by-stage flow diagram (stacks vertically on mobile, horizontal grid on desktop) */}
      <ol
        aria-label="SISE integration data flow steps"
        className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-3 items-stretch"
      >
        {FLOW_STAGES.map((stage, idx) => (
          <React.Fragment key={stage.step}>
            <li
              className={`rounded-sm border p-4 flex flex-col justify-between gap-3 ${
                isLight
                  ? 'bg-alpine-cream/70 border-alpine-ink/15'
                  : 'bg-alpine-pine/90 border-white/12'
              }`}
            >
              <div className="space-y-1">
                <span
                  className={`inline-block font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
                    isLight ? 'text-martech-700' : 'text-alpine-gold'
                  }`}
                >
                  Step {stage.step}
                </span>
                <p className="text-sm font-semibold leading-snug">
                  {stage.title}
                </p>
                <p
                  className={`font-mono text-[11px] ${
                    isLight ? 'text-alpine-ink/70' : 'text-alpine-mist'
                  }`}
                >
                  {stage.subtitle}
                </p>
              </div>

              <ul className="space-y-1.5 pt-2 border-t border-current/10">
                {stage.items.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2 text-xs leading-relaxed ${
                      isLight ? 'text-alpine-ink/85' : 'text-alpine-cream/85'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                        isLight ? 'bg-martech-700' : 'bg-alpine-gold'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>

            {idx < FLOW_STAGES.length - 1 && (
              <li
                aria-hidden="true"
                className={`flex items-center justify-center ${
                  isLight ? 'text-martech-700' : 'text-alpine-gold'
                }`}
              >
                <IoArrowDown className="text-base lg:hidden" />
                <IoArrowForward className="hidden lg:block text-base" />
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>

      <figcaption
        className={`pt-3 border-t border-current/10 text-xs leading-relaxed ${
          isLight ? 'text-alpine-ink/75' : 'text-alpine-mist'
        }`}
      >
        <strong className={isLight ? 'text-alpine-ink' : 'text-alpine-cream'}>
          Feedback loop:
        </strong>{' '}
        Shopify pre-orders update the live Founders 240 counter on Next.js (60s
        ISR) and trigger purchase suppression in Klaviyo so buyers automatically
        exit welcome and non-buyer promo flows. PostHog remains opted out until
        a visitor accepts analytics consent.
      </figcaption>
    </figure>
  );
};

export default SiseDataFlowDiagram;
