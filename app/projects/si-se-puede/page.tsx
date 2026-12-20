'use client';

import React from 'react';
import Image from 'next/image';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const SISE_TOKENS = [
  { name: 'Verde', token: 'bg/brand · action/primary', hex: '#0F763C', note: '5.7:1 AA w/ white', darkText: false },
  { name: 'Verde Noche', token: 'text/body', hex: '#123D2E', note: 'Primary body ink', darkText: false },
  { name: 'Rojo', token: 'text/accent · badges', hex: '#C32D27', note: '5.6:1 AA w/ white', darkText: false },
  { name: 'Hueso', token: 'bg/canvas · bg/body', hex: '#F4F0EC', note: 'Warm email canvas', darkText: true },
  { name: 'Negro', token: 'bg/inverse · headers', hex: '#010101', note: 'Strong borders & CTAs', darkText: false },
];

const SiSePuedeHero = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      {/* Main Product Hero */}
      <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] w-full overflow-hidden rounded-sm border border-white/10 bg-black">
        <Image
          src="/projects/si-se-puede/sise-cover.png"
          alt="SISE Limón tub and SI SE PUEDE shaker bottle on a running track"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 660px"
          className="object-cover object-center"
        />
        {/* Signature 5px Mexico Tricolor Accent Bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5"
          style={{
            background:
              'linear-gradient(90deg, #0F763C 0% 33.33%, #FFFFFF 33.33% 66.66%, #C32D27 66.66% 100%)',
          }}
        />
        <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-cream">
          Hecho en Dallas · EN / ES Platform
        </div>
      </div>

      {/* Right Column: Figma Foundations + Live Welcome Flow Preview */}
      <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-4">
        <div className="relative aspect-[16/9] lg:aspect-[16/9.5] w-full overflow-hidden rounded-sm border border-white/10 bg-[#F4F0EC]">
          <Image
            src="/projects/si-se-puede/figma-welcome-journey.png"
            alt="SISE Journey 1 Welcome Series: 4 HTML emails and 2 SMS/MMS touchpoints in Figma"
            fill
            priority
            sizes="(max-width: 1024px) 50vw, 460px"
            className="object-cover object-top"
          />
          <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-alpine-obsidian/80 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.15em] text-alpine-goldLight">
            10 Email + SMS Journeys
          </span>
        </div>

        <div className="relative aspect-[16/9] lg:aspect-[16/9.5] w-full overflow-hidden rounded-sm border border-white/10 bg-[#F4F0EC]">
          <Image
            src="/projects/si-se-puede/figma-foundations.png"
            alt="SISE Email Design System Foundations: Color tokens, typography ramp, spacing scale, and build rules"
            fill
            priority
            sizes="(max-width: 1024px) 50vw, 460px"
            className="object-cover object-top"
          />
          <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-alpine-obsidian/80 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.15em] text-alpine-goldLight">
            Figma Tokenized System
          </span>
        </div>
      </div>
    </div>

    {/* Live Figma Color Token Strip */}
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
      {SISE_TOKENS.map((swatch) => (
        <div
          key={swatch.name}
          className="rounded-sm border border-white/10 overflow-hidden bg-alpine-pine/70"
        >
          <div
            className="h-9 w-full flex items-center justify-between px-3"
            style={{ backgroundColor: swatch.hex }}
          >
            <span
              className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                swatch.darkText ? 'text-[#123D2E]' : 'text-white'
              }`}
            >
              {swatch.name}
            </span>
            <span
              className={`font-mono text-[10px] ${
                swatch.darkText ? 'text-[#123D2E]/80' : 'text-white/80'
              }`}
            >
              {swatch.hex}
            </span>
          </div>
          <div className="px-3 py-2 space-y-0.5">
            <p className="font-mono text-[10px] text-alpine-cream/85 truncate">
              {swatch.token}
            </p>
            <p className="text-[11px] text-alpine-mist truncate">{swatch.note}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function SiSePuedeCaseStudyPage() {
  return (
    <CaseStudyShell
      kicker="Full-Stack Web, Email & Design System"
      year="2026"
      title="Sí Se Puede (SISE)"
      hook="Built the end-to-end digital growth surface for a Dallas Latino-owned hydration brand with bilingual landing pages, 30 lifecycle emails & 10 SMS/MMS flows, and a WCAG-verified Figma design system."
      liveUrl="https://www.sisepuedeshop.com/"
      githubUrl="https://github.com/sisepuede214/sisepuedelandingpage"
      meta={[
        { label: 'Brand', value: 'Sí Se Puede (SISE) · Dallas, TX' },
        { label: 'Scope', value: 'Landing Pages · Email/SMS · Figma System' },
        { label: 'Role', value: 'Front-End & Growth Engineer' },
        { label: 'Scale', value: '4+ Live Surfaces · 30 Emails + 10 SMS' },
      ]}
      customHero={<SiSePuedeHero />}
      sections={[
        {
          eyebrow: 'Overview',
          title: 'One unified growth engine from grassroots 5K runs to the inbox',
          paragraphs: [
            'Sí Se Puede (SISE, "Hydration for the Cultura") is a Dallas-based, Latino-owned electrolyte drink brand rooted in community endurance running, from La Bandera 5K runs across Dallas, Houston, Austin, and San Antonio to the Moab 240 ultramarathon that inspired its Founders 240 launch.',
            'Instead of splitting web development, CRM architecture, and email creative across separate contractors, I owned the entire digital funnel end to end: bilingual (EN/ES) Next.js 16 campaign landing pages, server-side Klaviyo & Shopify integrations, opt-in PostHog funnel tracking, event-day load testing, and a tokenized Figma Email Design System powering 10 automated lifecycle journeys and campaigns.',
          ],
          callout: {
            title: 'Why this architecture matters',
            body: 'Every runner scanning a finish-line QR code enters one coherent system with the same brand tokens, bilingual voice, automatic per-event Klaviyo segmentation, and real-time Shopify purchase suppression so community members never receive stale promos after they convert.',
          },
        },
        {
          eyebrow: 'Landing Pages & Web Engineering',
          title: 'Bilingual (EN/ES) Next.js 16 multi-surface campaign platform',
          paragraphs: [
            'Engineered a high-speed Next.js 16 + React 19 + Tailwind CSS v4 platform (sisepuedeshop.com) with middleware-driven English/Spanish locale routing, Accept-Language detection, and persistent cookie switching across four distinct growth surfaces:',
          ],
          cards: [
            {
              title: 'Founders 240 Live Shopify Tracker',
              body: 'Dedicated /founders and /founders/welcome launch pages querying Shopify Admin GraphQL for unique non-cancelled "Pre-Order" customers (minus internal exclusions) with 60-second unstable_cache ISR, an animated #001 to #240 progress bar, live member chips, sold-out waitlist fallback, and private community onboarding.',
            },
            {
              title: 'QR Event Capture Pages (/photos & /mundial-5k)',
              body: 'Rapid-turn event landing pages deployed for La Bandera (Dallas, Houston, Austin, San Antonio), Mundial 5K × Hyphen, 214 Run Club, and the BMW Marathon Shakeout Run, featuring an RGB-glitch SISE Limón product tub tease, per-event Klaviyo list routing, and direct Shopify UTM handoff.',
            },
            {
              title: 'Live Community Run Hub (/run)',
              body: 'Server-rendered run schedule backed by Google Calendar via Apps Script. Automatically unwraps Google redirect, Eventbrite, and Drive share image URLs, builds one-click "Add to Google Calendar" links, and intercepts ?go=1 in Next.js middleware for instant QR-to-RSVP redirects.',
            },
            {
              title: 'Core Waitlist & Manifesto (/[locale])',
              body: 'Cinco de Mayo pre-order countdown, community video manifesto, returning-visitor identity recognition (SignupGate), and tracked social/conversion CTAs styled with the signature 5px Mexico tricolor bar.',
            },
          ],
        },
        {
          eyebrow: 'CRM, Analytics & Event-Day Load Testing',
          title: 'Klaviyo server pipeline, opt-in PostHog funnels & k6 stress testing',
          paragraphs: [
            'Event-day QR drops compress hundreds of mobile signups into a tight finish-line window. I engineered the backend capture routes and instrumentation specifically for messy real-world traffic and strict privacy compliance:',
          ],
          bullets: [
            {
              label: '3-Step Server-Side Klaviyo API (/api/subscribe)',
              text: 'Validates email and normalizes US/international phone numbers to E.164, resolves 409 duplicate-profile conflicts via automatic profile patching, submits backdated email + SMS consent bulk-subscribe jobs to source-specific Klaviyo lists (mundial_5K, la_bandera_houston, 214runclub, bmw_shakeout_run), and logs custom landing_touchpoint events.',
            },
            {
              label: 'Return-Visit & Founders Attribution',
              text: 'Built /api/touchpoint and /api/founders-visit routes so repeat QR scans and /founders visits (both known and anonymous visitor_id sessions) enrich Klaviyo profiles with last_touchpoint, visited_founders_page, language, and UTM context.',
            },
            {
              label: 'Strict Opt-In PostHog Product Analytics',
              text: 'Initialized posthog-js with opt_out_capturing_by_default behind a persistent consent banner, capturing $pageview → signup_form_started → signup_submitted → signup_success → identify(email) plus language_switched and CTA click attribution.',
            },
            {
              label: 'k6 Event-Day Load Testing (tests/k6/event-day-load.js)',
              text: 'Built two realistic k6 scenarios (hobby_plan baseline and capacity_probe up to 110 VUs) modeling 2,000+ 5K runners across a 95-minute race timeline, heavily skewed Spanish (75% ES / 25% EN) with 40% SMS opt-in and 25% same-day return visits, to measure p95/p99 latency and Klaviyo 3× fan-out rate limits before race day.',
            },
          ],
        },
        {
          eyebrow: 'Figma Design System',
          title: 'Tokenized 600px HTML email & brand system built from scratch',
          paragraphs: [
            'To make sure every lifecycle flow and rapid-turn event campaign ships fast without visual drift, I authored the complete SISE Email Design System in Figma, bridging brand direction straight into production HTML email and the web /run hub.',
          ],
          cards: [
            {
              title: '15 WCAG AA Semantic Color Variables',
              body: 'Defined semantic tokens (bg/canvas, bg/brand, text/heading, text/body, action/primary, border/default) grounded in Verde (#0F763C, 5.7:1 white contrast), Verde Noche (#123D2E), Rojo (#C32D27, 5.6:1 white / 4.9:1 on Hueso), Hueso (#F4F0EC), and Negro (#010101), accented by the 8px Mexico Tricolor divider.',
            },
            {
              title: '10 Typography Styles & Email Fallbacks',
              body: 'Built a full typographic ramp from Display (48px Archivo Black Italic, mirroring the SISE wordmark) and Archivo Bold subheads/buttons down to Inter 16px body and 12px legal, paired with safe Arial Black and Arial email fallbacks.',
            },
            {
              title: '12 Reusable Component Sets + Animated Strips',
              body: 'Componentized Button (Primary, Secondary, Outline), Spacer (16/32/48), Divider, Header (Centered & Logo+Link), Hero (Image & Brand), Text Block (Left & Center), Product Card, Two Column, Footer, and 3 animated brand Logo-Strip GIF banners.',
            },
            {
              title: 'Strict 600px HTML Email Build Spec',
              body: 'Documented table-based inline CSS rules, 40px desktop / 20px mobile gutters with <480px stacking, bulletproof 48px+ cell buttons, live text only (no baked copy), 2× retina asset sizing (1200×640 hero, 500×500 product), Klaviyo unsubscribe compliance, and EN/ES module parity.',
            },
          ],
          callout: {
            title: 'Cross-channel system payoff',
            body: 'The exact same visual grammar (Verde hero blocks, 8px tricolor rules, Archivo Black Italic headlines, and 0px square-corner bulletproof CTAs) carries directly from Figma emails into the /run Next.js landing page, keeping web and inbox unmistakably one brand.',
          },
        },
        {
          eyebrow: 'Lifecycle Email & SMS Architecture',
          title: '30 HTML emails + 10 SMS/MMS touchpoints across 10 journeys',
          paragraphs: [
            'Built out the entire Klaviyo retention and campaign ecosystem in Figma and production templates, engineered to convert through community, real run photography, and product proof rather than heavy discounting:',
          ],
          bullets: [
            {
              label: 'Journey 1 · Welcome Series (4 Emails + 2 SMS/MMS)',
              text: 'W1 Welcome + First Run, W2 Built by the Culture, W3 Meet SISE Limón (How to SISE), and W4 Social Proof over 7 days, paired with an immediate opt-in SMS, Day 5 run-invite MMS, and automatic flow exit on first purchase.',
            },
            {
              label: 'Journey 2 & 3 · Abandoned Cart & Post-Purchase (6 Emails + 2 SMS)',
              text: '3-step cart recovery (AC1 to AC3 + 4-hour SMS nudge) and 3-step buyer onboarding (PP1 Gracias, PP2 How to SISE, PP3 Check-In + delivery-day SMS).',
            },
            {
              label: 'Journey 4 & 5 · Upsell, Restock & Win-Back (5 Emails + 2 SMS/MMS)',
              text: 'Shaker cross-sell (UC1), Day 25-of-30 replenishment email + MMS (UC2) timed to the 30-serving tub cycle, and a 3-touch sunset/win-back flow (WB1 to WB3 + SMS).',
            },
            {
              label: 'Journey 6 · Newsletter & Promotions (3 Emails + 2 SMS/MMS)',
              text: 'Modular editorial newsletter (La Carta), Shaker Drop launch email + MMS, Small Business Saturday, and day-before community run SMS reminders.',
            },
            {
              label: 'Brand & Community Campaigns (12 Emails + 2 MMS)',
              text: 'Meet SISE 3-part non-buyer series (dynamically suppressing <14-day subscribers, 90+ day unengaged, and mid-series buyers), Buyers Campaign (B1 to B3 + customer-only MMS), Athlete Spotlight Journey (Jeo, Dev, Martin, Juan + Pick Your Pack), and the BMW Marathon Shakeout Run Eventbrite email + MMS synced with /photos and /run.',
            },
          ],
        },
      ]}
      galleryTitle="Figma Design System & Email Journeys"
      galleryIntro="Exported directly from the live SISE Email Design System Figma file. Click any board to inspect full resolution."
      gallery={[
        {
          src: '/projects/si-se-puede/figma-foundations.png',
          alt: 'SISE Email Design System Foundations in Figma',
          caption: '01 · Foundations: 15 WCAG AA Tokens, Type Ramp, Spacing & Build Rules',
        },
        {
          src: '/projects/si-se-puede/figma-components.png',
          alt: 'SISE Reusable Figma Email Component Library',
          caption: '02 · Components: 12 Reusable 600px Email Modules & Animated Strips',
        },
        {
          src: '/projects/si-se-puede/figma-welcome-journey.png',
          alt: 'SISE Journey 1 Welcome Series: 4 Emails and 2 SMS/MMS',
          caption: '03 · Journey 1: Welcome Series (4 Emails + 2 SMS/MMS, Purchase Exit)',
        },
        {
          src: '/projects/si-se-puede/figma-launch-campaign.png',
          alt: 'SISE Meet SISE 3-Part Non-Buyer Campaign',
          caption: '04 · Meet SISE: 3-Part Non-Buyer Series with Dynamic Auto-Suppression',
        },
        {
          src: '/projects/si-se-puede/figma-athlete-spotlight.png',
          alt: 'SISE Athlete Spotlight Journey featuring Jeo, Dev, Martin, and Juan',
          caption: '05 · Athlete Spotlight Journey: 4 Crew Features + Pick Your Pack',
        },
        {
          src: '/projects/si-se-puede/figma-bmw-shakeout.png',
          alt: 'SISE BMW Marathon Shakeout Run Email and MMS Campaign',
          caption: '06 · BMW Marathon Shakeout Run: Synced Event Email + MMS Activation',
        },
      ]}
      stack={[
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind CSS v4',
        'Figma Design Systems',
        'Klaviyo API',
        'Shopify Admin GraphQL',
        'PostHog',
        'Google Apps Script',
        'k6 Load Testing',
        'Bilingual i18n (EN/ES)',
        'HTML/CSS Email',
      ]}
      nextProject={{
        title: 'Abercrombie × NFL',
        subtitle: 'CeeDee Lamb Fort Worth Activation · Geo-targeted email & push',
        href: '/martech/af-x-nfl',
      }}
    />
  );
}
