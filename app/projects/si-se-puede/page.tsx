'use client';

import React from 'react';
import Image from 'next/image';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';
import SiseDataFlowDiagram from '@/app/componenets/case-study/SiseDataFlowDiagram';
import SiseDemoVideo from '@/app/componenets/case-study/SiseDemoVideo';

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
          alt="SISE Limón hydration tub and shaker bottle on an outdoor running track"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 660px"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5"
          style={{
            background:
              'linear-gradient(90deg, #0F763C 0% 33.33%, #FFFFFF 33.33% 66.66%, #C32D27 66.66% 100%)',
          }}
        />
        <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 font-mono text-[10px] uppercase tracking-[0.18em] text-alpine-cream">
          Direct Client · EN / ES Platform
        </div>
      </div>

      {/* Right Column: Figma Foundations + Live Welcome Flow Preview */}
      <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-4">
        <div className="relative aspect-[16/9] lg:aspect-[16/9.5] w-full overflow-hidden rounded-sm border border-white/10 bg-[#F4F0EC]">
          <Image
            src="/projects/si-se-puede/figma-welcome-journey.png"
            alt="SISE Journey 1 Welcome Series showing 4 HTML emails and 2 SMS/MMS touchpoints in Figma"
            fill
            priority
            sizes="(max-width: 1024px) 50vw, 460px"
            className="object-cover object-top"
          />
          <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-alpine-obsidian/85 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.15em] text-alpine-goldLight">
            10 Email + SMS Journeys
          </span>
        </div>

        <div className="relative aspect-[16/9] lg:aspect-[16/9.5] w-full overflow-hidden rounded-sm border border-white/10 bg-[#F4F0EC]">
          <Image
            src="/projects/si-se-puede/figma-foundations.png"
            alt="SISE Email Design System Foundations showing WCAG AA color tokens, typography ramp, spacing scale, and HTML email rules"
            fill
            priority
            sizes="(max-width: 1024px) 50vw, 460px"
            className="object-cover object-top"
          />
          <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-alpine-obsidian/85 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.15em] text-alpine-goldLight">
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
                swatch.darkText ? 'text-[#123D2E]/85' : 'text-white/85'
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
      kicker="Direct Client Implementation"
      year="2026"
      title="Sí Se Puede (SISE)"
      hook="End-to-end client implementation connecting bilingual Next.js landing pages with Klaviyo, Shopify, PostHog, Google Calendar, and 10 automated email and SMS flows."
      liveUrl="https://www.sisepuedeshop.com/"
      githubUrl="https://github.com/sisepuede214/sisepuedelandingpage"
      meta={[
        { label: 'Client', value: 'Sí Se Puede (SISE) · Dallas, TX' },
        { label: 'Relationship', value: 'Direct Client Implementation' },
        { label: 'Role', value: 'Freelance Developer' },
        { label: 'Deliverables', value: '4+ Web Surfaces · 30 Emails + 10 SMS' },
      ]}
      customHero={<SiSePuedeHero />}
      sections={[
        {
          eyebrow: 'Problem',
          title: 'Requirements for a unified bilingual web, CRM, and launch setup',
          paragraphs: [
            // TODO: Add specific client kickoff requirements, constraints, or launch timeline details if you want them documented here.
            'Sí Se Puede (SISE) is a Dallas-based, Latino-owned electrolyte brand built around community endurance running—from La Bandera 5K runs across Dallas, Houston, Austin, and San Antonio to the Moab 240 ultramarathon behind its Founders 240 launch.',
            'Ahead of launch and live 5K activations, the brand needed one bilingual (English/Spanish) setup to capture finish-line QR signups, display live Founders 240 pre-order progress from Shopify, publish community run schedules, and trigger automated email and SMS follow-ups. Splitting web builds, CRM plumbing, analytics, and email design across disconnected tools would create duplicate profiles, missing event attribution, and promos sent to people who had already ordered.',
          ],
        },
        {
          eyebrow: 'My role',
          title: 'Direct client implementation from requirements through launch',
          paragraphs: [
            'I worked directly with the SISE team to define implementation requirements and build the full stack end to end: bilingual Next.js 16 landing pages, server-side Klaviyo and Shopify integrations, Google Calendar scheduling, consent-gated PostHog analytics, a tokenized Figma email design system, 10 automated Klaviyo email/SMS journeys, and pre-launch k6 load testing.',
          ],
        },
        {
          eyebrow: 'What I built',
          title: 'Next.js landing pages, CRM & commerce integrations, email/SMS flows, and load testing',
          cards: [
            {
              title: 'Bilingual Next.js 16 Landing Pages',
              body: 'Built sisepuedeshop.com with Next.js 16, React 19, TypeScript, and Tailwind CSS v4, using middleware Accept-Language detection and persistent cookie switching across /[locale] (waitlist & manifesto), /founders & /founders/welcome, /photos & /mundial-5k (QR event capture), and /run (Community Run Hub).',
            },
            {
              title: 'Klaviyo Server-Side Capture Pipeline',
              body: 'Built /api/subscribe, /api/touchpoint, and /api/founders-visit routes with E.164 phone normalization, 409 duplicate-profile patching, backdated email + SMS consent bulk-subscribe jobs to per-event lists (mundial_5K, la_bandera_houston, 214runclub, bmw_shakeout_run), and repeat-visit attribution.',
            },
            {
              title: 'Shopify Admin GraphQL & Google Calendar',
              body: 'Connected /founders to Shopify Admin GraphQL with a 60-second unstable_cache ISR query counting unique non-cancelled "Pre-Order" customers for the live #001–#240 tracker and sold-out fallback, plus UTM handoff to Shopify checkout. Connected /run to Google Calendar via Apps Script with ?go=1 middleware QR-to-RSVP redirects.',
            },
            {
              title: 'Opt-In PostHog Funnel Analytics',
              body: 'Initialized posthog-js with opt_out_capturing_by_default behind a persistent consent banner, tracking $pageview → signup_form_started → signup_submitted → signup_success → identify(email), language_switched, and CTA click attribution.',
            },
          ],
          bullets: [
            {
              label: 'Tokenized 600px Figma Email Design System',
              text: 'Authored 15 WCAG AA semantic color variables (Verde #0F763C, Verde Noche #123D2E, Rojo #C32D27, Hueso #F4F0EC, Negro #010101), 10 typography styles with Arial fallbacks, 12 reusable component sets, and documented 600px table-based HTML build rules with EN/ES module parity.',
            },
            {
              label: '30 HTML Emails + 10 SMS/MMS Touchpoints Across 10 Flows',
              text: 'Built Journey 1 Welcome Series (4 emails + 2 SMS/MMS with purchase exit), Journey 2 Abandoned Cart (3 emails + 4-hour SMS), Journey 3 Post-Purchase (3 emails + delivery-day SMS), Journey 4 & 5 Upsell/Day-25 Restock & Win-Back (5 emails + 2 SMS/MMS), Journey 6 Newsletter/Promos (3 emails + 2 SMS/MMS), and brand/community campaigns (Meet SISE non-buyer series with dynamic suppression, Buyers, Athlete Spotlight, and BMW Marathon Shakeout Run).',
            },
            {
              label: 'Pre-Launch k6 Event-Day Load Testing',
              text: 'Wrote tests/k6/event-day-load.js with two scenarios (hobby_plan and capacity_probe up to 110 VUs) modeling 2,000+ finish-line QR scans across 95 minutes (75% ES / 25% EN, 40% SMS opt-in, 25% repeat visits) to check p95/p99 latency and Klaviyo rate limits before race day.',
            },
          ],
          customContent: <SiseDemoVideo variant="light" />,
        },
        {
          eyebrow: 'How the systems connect',
          title: 'Data flow across Next.js, Klaviyo, Shopify, Google Calendar, and PostHog',
          paragraphs: [
            'Every runner scanning a finish-line QR code or visiting the Founders 240 page enters one connected data flow. Next.js API routes normalize contact data and route signups into source-specific Klaviyo lists, Shopify powers live pre-order inventory and purchase suppression, Google Calendar drives the run schedule, and PostHog measures funnel conversion only after explicit consent.',
          ],
          customContent: <SiseDataFlowDiagram variant="light" />,
        },
        {
          eyebrow: 'Result',
          title: 'Launch-ready bilingual web and retention platform',
          paragraphs: [
            // TODO: Add verified post-launch SISE metrics (total signups, conversion rate, Founders 240 pre-orders, or email/SMS engagement).
            'Launched four live bilingual web surfaces on sisepuedeshop.com wired directly to Klaviyo, Shopify, PostHog, and Google Calendar, alongside 30 email templates, 10 SMS/MMS touchpoints across 10 automated Klaviyo flows, and a WCAG AA Figma design system shared between web and email.',
            'Running k6 event-day simulations before race day validated API behavior under burst QR traffic and confirmed Klaviyo rate-limit headroom prior to live 5K activations.',
          ],
        },
        {
          eyebrow: 'What I learned',
          title: 'Building for messy real-world event traffic from day one',
          paragraphs: [
            // TODO: Review and personalize this takeaway in your own words.
            'Shipping a live client implementation across web, commerce, and CRM reinforced how much reliability comes from handling operational edge cases early: normalizing phone numbers to E.164, patching duplicate 409 Klaviyo profiles cleanly, gating analytics on user consent, and testing burst QR traffic before an actual 5K finish line.',
          ],
        },
      ]}
      galleryTitle="Figma Design System & Email Journeys"
      galleryIntro="Exported directly from the live SISE Email Design System Figma file. Click any board to inspect full resolution."
      gallery={[
        {
          src: '/projects/si-se-puede/figma-foundations.png',
          alt: 'SISE Email Design System Foundations board in Figma',
          caption: '01 · Foundations: 15 WCAG AA Tokens, Type Ramp, Spacing & Build Rules',
        },
        {
          src: '/projects/si-se-puede/figma-components.png',
          alt: 'SISE reusable 600px Figma email component library',
          caption: '02 · Components: 12 Reusable 600px Email Modules & Animated Strips',
        },
        {
          src: '/projects/si-se-puede/figma-welcome-journey.png',
          alt: 'SISE Journey 1 Welcome Series showing 4 emails and 2 SMS/MMS touchpoints',
          caption: '03 · Journey 1: Welcome Series (4 Emails + 2 SMS/MMS, Purchase Exit)',
        },
        {
          src: '/projects/si-se-puede/figma-launch-campaign.png',
          alt: 'SISE Meet SISE 3-part non-buyer campaign with dynamic suppression rules',
          caption: '04 · Meet SISE: 3-Part Non-Buyer Series with Dynamic Auto-Suppression',
        },
        {
          src: '/projects/si-se-puede/figma-athlete-spotlight.png',
          alt: 'SISE Athlete Spotlight Journey featuring community runners Jeo, Dev, Martin, and Juan',
          caption: '05 · Athlete Spotlight Journey: 4 Crew Features + Pick Your Pack',
        },
        {
          src: '/projects/si-se-puede/figma-bmw-shakeout.png',
          alt: 'SISE BMW Marathon Shakeout Run synced email and MMS campaign',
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
        title: 'Abercrombie & Fitch: Responsys to Cordial',
        subtitle: 'Enterprise ESP migration across 1M+ global subscribers and 4 regions',
        href: '/martech/responsys-to-cordial',
      }}
    />
  );
}
