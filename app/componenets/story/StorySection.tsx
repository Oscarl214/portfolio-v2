'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { IoArrowForward } from 'react-icons/io5';
import StipplePortrait from './StipplePortrait';

interface StorySectionProps {
  standalone?: boolean;
}

const DISCIPLINES = [
  {
    num: '01',
    title: 'Front-End & Web Engineering',
    description:
      'Conversion-focused, performance-optimized web applications built in Next.js, React, TypeScript, and Tailwind CSS, translating client business goals into fast, responsive products.',
  },
  {
    num: '02',
    title: 'Digital Operations & Email Architecture',
    description:
      'Tokenized Figma design systems and responsive HTML/CSS campaigns built, QA’d, and deployed across email and mobile channels in Cordial, Klaviyo, and Oracle Responsys.',
  },
  {
    num: '03',
    title: 'B2B & B2C Lifecycle Systems',
    description:
      'Scalable customer experiences across B2B financial services and B2C retail, pairing multi-channel triggers, A/B experimentation, geo-targeting, and API suppression.',
  },
  {
    num: '04',
    title: 'Tooling & Cross-Team Delivery',
    description:
      'Internal engineering accelerators and tight alignment across marketing, creative, product, and technical teams, from Manifest V3 CMS tooling to automated lead workflows.',
  },
];

const CAREER_ROLES = [
  {
    period: 'Current Role · B2B Financial Services',
    role: 'Digital Operations, Front End & Email',
    company: 'Capital One · Auto Finance',
    logo: '/Capital_One_logo.png',
    logoAlt: 'Capital One',
    current: true,
    summary:
      'Supporting Capital One’s Financial Services Auto business by coding, QAing, and deploying scalable digital campaigns and customer experiences across email and mobile channels.',
  },
  {
    period: 'Previously · B2C Retail',
    role: 'Growth & Email Engineer',
    company: 'Abercrombie & Fitch Co.',
    logo: '/AF.png',
    logoAlt: 'Abercrombie & Fitch',
    current: false,
    summary:
      'Engineered responsive HTML/Smarty email architecture reaching 1M+ subscribers across 4 global regions, leading customer journey personalization and the Oracle Responsys to Cordial migration.',
  },
  {
    period: 'Career Start · B2B Enterprise',
    role: 'Global Alliance Partner Marketing Intern',
    company: 'Oracle Corporation · Deloitte Alliance',
    logo: '/oracle-logo.svg',
    logoAlt: 'Oracle Corporation',
    current: false,
    summary:
      'Owned internal microsite and Deloitte partner updates on Oracle.com, produced partner promotions and Redwood FY23 deck design, tracked references in Wrike, and coordinated Oracle CloudWorld partner ops.',
  },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Build around real audiences',
    description:
      'Whether a B2B auto finance partner opening a mobile update or a retail shopper catching a product drop on their commute, strong engineering meets people where they actually are.',
  },
  {
    num: '02',
    title: 'Bridge execution and business impact',
    description:
      'Marketing loses intent in translation, and engineering can lose sight of the customer. Working across digital operations, creative, and production code keeps every launch accurate and scalable.',
  },
  {
    num: '03',
    title: 'Always climbing',
    description:
      'From hiking the Tetons and Mount Rainier to pushing campaign reliability and modern web craft further every sprint, quality comes from raising yesterday’s standard.',
  },
];

const BRANDS = [
  'Capital One',
  'Abercrombie & Fitch',
  'Oracle',
  'Deloitte × Oracle Alliance',
  'Hollister Co.',
  'Sí Se Puede (SISE)',
  'NFL Collaborations',
  'NCAA Partnerships',
  'Dallas Tifo Market',
  'Pintech Collective',
  'Vida Bebidas',
];

const StorySection: React.FC<StorySectionProps> = ({ standalone = false }) => {
  return (
    <section
      id="story"
      className={`relative bg-alpine-cream text-alpine-ink overflow-hidden ${
        standalone ? 'pt-28 pb-24' : 'py-24 md:py-32'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 alpine-grain opacity-[0.05]" />

      <div className="relative max-w-[1380px] mx-auto px-6 md:px-10 space-y-24 md:space-y-28">
        {/* Split-Screen Living Particle Portrait + Philosophy Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <StipplePortrait />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-terracotta">
                The Story
              </p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-alpine-terracotta leading-[1.02]">
                Where engineering meets customer experience.
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-alpine-ink/85 leading-relaxed max-w-2xl">
              <p>
                I&apos;m Oscar Leal, a{' '}
                <strong className="font-semibold text-alpine-ink">
                  Front-End &amp; Growth-Focused Developer
                </strong>{' '}
                working at the intersection of engineering, digital marketing,
                and customer experience. I currently work in{' '}
                <strong className="font-semibold text-alpine-ink">
                  Digital Operations at Capital One
                </strong>
                , supporting the{' '}
                <strong className="font-semibold text-alpine-ink">
                  B2B Financial Services Auto
                </strong>{' '}
                business by coding, QAing, and deploying scalable digital
                campaigns and customer experiences across email and mobile
                channels.
              </p>
              <p>
                My background spans both{' '}
                <strong className="font-semibold text-alpine-ink">
                  B2C retail
                </strong>{' '}
                and{' '}
                <strong className="font-semibold text-alpine-ink">
                  B2B enterprise &amp; financial services
                </strong>
                . I started my career on{' '}
                <strong className="font-semibold text-alpine-ink">
                  Oracle&apos;s Global Alliance Partner Marketing
                </strong>{' '}
                team supporting the Deloitte partnership and{' '}
                <span className="font-mono text-[15px] text-alpine-ink/90">
                  Oracle.com
                </span>{' '}
                microsites, then engineered 1M+ subscriber lifecycle systems at{' '}
                <strong className="font-semibold text-alpine-ink">
                  Abercrombie &amp; Fitch
                </strong>
                .
              </p>
              <p>
                Alongside my corporate role, I partner directly with freelance
                clients to ship conversion-focused, performance-optimized web
                experiences in{' '}
                <strong className="font-semibold text-alpine-ink">
                  Next.js, React, TypeScript, and Tailwind CSS
                </strong>
                , turning business goals into fast, responsive products that
                drive lead generation, engagement, and measurable growth.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Career Trajectory: 3 Fortune 500 Roles (B2B + B2C) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-terracotta">
                Experience
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-alpine-ink mt-1">
                From enterprise alliances to B2B digital operations.
              </h3>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-alpine-muted">
              B2B Financial Services · B2C Retail · Enterprise Tech
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CAREER_ROLES.map((item) => (
              <div
                key={item.company}
                className={`p-6 rounded-sm border flex flex-col justify-between gap-5 transition-colors ${
                  item.current
                    ? 'bg-white/85 border-alpine-terracotta/30 shadow-sm'
                    : 'bg-white/55 border-alpine-ink/10 hover:border-alpine-ink/25'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 shrink-0 flex items-center justify-center rounded bg-alpine-cream border border-alpine-ink/10 p-1.5">
                      <Image
                        src={item.logo}
                        alt={item.logoAlt}
                        width={44}
                        height={44}
                        unoptimized={item.logo.endsWith('.svg')}
                        className="object-contain max-h-9 w-auto rounded-[3px]"
                      />
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`font-mono text-[10px] uppercase tracking-[0.15em] ${
                          item.current
                            ? 'text-alpine-terracotta font-medium'
                            : 'text-alpine-muted'
                        }`}
                      >
                        {item.period}
                      </p>
                      <p className="text-sm font-semibold text-alpine-ink leading-snug mt-0.5">
                        {item.role}
                      </p>
                      <p className="text-xs text-alpine-muted mt-0.5">
                        {item.company}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-alpine-ink/75 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Numbers Band */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-alpine-ink/15">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-muted mb-3">
              Scale
            </p>
            <p className="text-4xl sm:text-5xl font-bold tracking-tight text-alpine-ink">
              1M+
            </p>
            <p className="mt-2 text-sm text-alpine-ink/70 max-w-xs">
              Subscribers reached across global retail sends and high-volume
              enterprise email &amp; mobile channels.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-muted mb-3">
              Range
            </p>
            <p className="text-4xl sm:text-5xl font-bold tracking-tight text-alpine-ink">
              B2B + B2C
            </p>
            <p className="mt-2 text-sm text-alpine-ink/70 max-w-xs">
              Spanning commercial financial services, enterprise partner
              alliances, global retail, and client web platforms.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alpine-muted mb-3">
              Enterprise
            </p>
            <p className="text-4xl sm:text-5xl font-bold tracking-tight text-alpine-ink">
              3 Fortune 500
            </p>
            <p className="mt-2 text-sm text-alpine-ink/70 max-w-xs">
              Capital One, Abercrombie &amp; Fitch, and Oracle, bridging
              technical execution with measurable business impact.
            </p>
          </div>
        </div>

        {/* What I Do (01 - 04) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-terracotta">
              What I Do
            </p>
            <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-alpine-ink leading-tight">
              One engineer across the full growth surface.
            </h3>
            <p className="text-sm text-alpine-ink/70 leading-relaxed max-w-sm">
              From the storefront that captures attention, to the email and push
              architecture that drives retention, to the tools that accelerate
              the team.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {DISCIPLINES.map((item) => (
              <div
                key={item.num}
                className="p-7 rounded-sm bg-white/65 border border-alpine-ink/10 space-y-3 hover:border-alpine-terracotta/40 transition-colors"
              >
                <span className="font-mono text-xs text-alpine-terracotta">
                  {item.num}
                </span>
                <h4 className="text-xl font-semibold tracking-tight text-alpine-ink">
                  {item.title}
                </h4>
                <p className="text-sm text-alpine-ink/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Brands & Clients */}
        <div className="space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-muted">
            Brands, Partnerships &amp; Clients
          </p>
          <div className="flex flex-wrap gap-2.5">
            {BRANDS.map((brand) => (
              <span
                key={brand}
                className="px-4 py-2 rounded-full border border-alpine-ink/15 bg-white/55 text-sm font-medium text-alpine-ink/85"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* What Matters to Me (01 - 03) */}
        <div className="space-y-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-alpine-terracotta">
              What Matters to Me
            </p>
            <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-alpine-ink mt-1">
              Principles behind the work
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className="pt-6 border-t border-alpine-ink/20 space-y-3"
              >
                <span className="font-mono text-xs text-alpine-terracotta">
                  {principle.num}
                </span>
                <h4 className="text-xl font-semibold tracking-tight text-alpine-ink">
                  {principle.title}
                </h4>
                <p className="text-sm text-alpine-ink/75 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

          {!standalone && (
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-alpine-terracotta hover:text-alpine-ink transition-colors"
              >
                <span>Want to collaborate or discuss a role? Let&apos;s talk</span>
                <IoArrowForward />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StorySection;
