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

interface CareerRole {
  context: string;
  // Dates stay hidden on the live page when empty; supply verified dates to display them.
  dates: string;
  role: string;
  company: string;
  logo?: string;
  logoAlt?: string;
  monogram?: string;
  current: boolean;
  bullets: string[];
}

const CAREER_ROLES: CareerRole[] = [
  {
    context: 'Current Role · B2B Financial Services',
    // TODO: Add Capital One start date (e.g. "Month YYYY – Present").
    dates: '',
    // TODO: Confirm exact official Capital One job title.
    role: 'Digital Operations, Front End & Email',
    company: 'Capital One · Auto Finance',
    logo: '/Capital_One_logo.png',
    logoAlt: 'Capital One logo',
    current: true,
    bullets: [
      'Code, QA, and deploy email and mobile digital campaigns supporting Capital One’s B2B Financial Services Auto business.',
      'Work within digital operations workflows to keep scheduled and recurring customer communications accurate and ready for launch.',
    ],
  },
  {
    context: 'Previously · B2C Retail',
    // TODO: Add Abercrombie & Fitch start and end dates (2026 resume lists "Nov 2023 – Present"; update with actual end date).
    dates: '',
    // TODO: Confirm exact official A&F job title ("Marketing Email Developer" on 2026 resume vs. "Email Developer" on 2025 resume).
    role: 'Marketing Email Developer',
    company: 'Abercrombie & Fitch Co.',
    logo: '/AF.png',
    logoAlt: 'Abercrombie & Fitch logo',
    current: false,
    bullets: [
      'Played a key role in migrating promotional and lifecycle campaigns from Oracle Responsys to Cordial for 1M+ global subscribers across USCAN, EUUK, Germany, and Mexico.',
      'Partnered with Cordial platform engineers, analytics, martech, and in-house designers to test API endpoints, dynamic promo logic, and real-time purchase suppression in sandboxes ahead of multi-brand launches.',
      'Advised design partners on email layout constraints in Figma and Photoshop, QA’d templates across 20+ clients in Email on Acid, and troubleshot live issues to unblock sends.',
      'Built an internal Manifest V3 Chrome extension (Dev Team Quick Grabs) with pre-validated CMS snippets and localized CTAs that was adopted team-wide and helped onboard new developers.',
    ],
  },
  {
    context: 'Direct Client Implementations',
    // TODO: Confirm Os World freelance date range is still accurate (sourced from OscarLealResume2026V2.pdf).
    dates: 'Sep 2023 – Present',
    role: 'Freelance Developer',
    company: 'Os World · Independent Client Work',
    monogram: 'OW',
    current: true,
    bullets: [
      'Meet directly with clients—including Sí Se Puede (SISE), Pintech Collective, Dallas Tifo Market, and Vida Bebidas—to gather requirements, run weekly check-ins, and align on launch scope.',
      'Connect Next.js, React, and TypeScript sites with Klaviyo, Shopify Admin GraphQL, PostHog, Stripe, Google Calendar (Apps Script), Prisma/MongoDB, NodeMailer, and AWS S3.',
      'Document components, copy rationale, and data flow in Storybook and tokenized Figma email systems so clients can maintain campaigns after launch.',
    ],
  },
  {
    context: 'Internship · B2B Enterprise',
    // TODO: Confirm Oracle internship dates and exact title ("Marketing Specialist Intern" on 2026 resume vs. "Global Alliance Partner Marketing Intern").
    dates: 'Jun – Aug 2022',
    role: 'Global Alliance Partner Marketing Intern',
    company: 'Oracle Corporation · Deloitte Alliance',
    logo: '/oracle-logo.svg',
    logoAlt: 'Oracle Corporation logo',
    current: false,
    bullets: [
      'Updated internal microsites and Deloitte partner pages on Oracle.com using HTML, CSS, and JavaScript.',
      'Worked with event executives and account managers to document and coordinate partner accommodations for Oracle CloudWorld.',
      'Tracked partner promotions and references in Wrike, applied Oracle Redwood design to Deloitte’s FY23 deck, and assisted with internal reporting.',
    ],
  },
];

// Grouped skills strictly derived from platforms and technologies already verified in this repo.
// TODO: Confirm whether Salesforce Marketing Cloud (SFMC) should remain listed and whether Mailchimp (from legacy LogoCarousel.tsx) should be added.
const SKILL_GROUPS = [
  {
    num: '01',
    title: 'Marketing platforms',
    items: [
      'Cordial',
      'Oracle Responsys',
      'Klaviyo',
      'Salesforce Marketing Cloud (SFMC)',
    ],
  },
  {
    num: '02',
    title: 'Integrations and data',
    items: [
      'REST APIs',
      'Shopify Admin GraphQL',
      'Klaviyo API',
      'Google Apps Script',
      'Audience Segmentation',
      'API Purchase Suppression',
      'Node.js',
      'Prisma',
      'MySQL & MongoDB',
      'AWS S3 & RDS',
      'Stripe',
      'NodeMailer',
    ],
  },
  {
    num: '03',
    title: 'Front end and email',
    items: [
      'HTML5 & CSS3',
      'Responsive HTML Email',
      'Smarty (PHP)',
      'JavaScript & TypeScript',
      'React & Next.js',
      'Tailwind CSS',
      'Email on Acid (Cross-Client QA)',
      'Chrome Extensions (Manifest V3)',
      'k6 Load Testing',
      'Git & CI/CD',
    ],
  },
  {
    num: '04',
    title: 'Design and analytics',
    items: [
      'Figma & Email Design Systems',
      'Adobe Photoshop',
      'Storybook',
      'PostHog (Events, Funnels & Cohorts)',
      'Google Analytics 4 (GA4)',
      'A/B Testing & Experimentation',
      'Jira & Wrike',
    ],
  },
];

const EMPLOYER_WORK_BRANDS = [
  { name: 'Capital One', relationship: 'Employer' },
  { name: 'Abercrombie & Fitch', relationship: 'Employer' },
  { name: 'Hollister Co.', relationship: 'A&F Sister Brand' },
  { name: 'A&F × NFL', relationship: 'Campaign' },
  { name: 'Hollister × NCAA', relationship: 'Campaign' },
  { name: 'Oracle', relationship: 'Employer (Intern)' },
  { name: 'Deloitte × Oracle Alliance', relationship: 'Partner Program' },
];

const DIRECT_CLIENTS = [
  'Sí Se Puede (SISE)',
  'Dallas Tifo Market',
  'Pintech Collective',
  'Vida Bebidas',
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Build around real audiences',
    description:
      'Whether a B2B auto finance partner opens an update on mobile or a runner scans a 5K finish-line QR code, the tools behind a campaign should work cleanly for the person receiving it.',
  },
  {
    num: '02',
    title: 'Keep marketing and engineering aligned',
    description:
      'Campaigns stall when requirements get lost between marketing, design, and production code. Working directly with stakeholders and platform engineers keeps launches accurate and on schedule.',
  },
  {
    num: '03',
    title: 'Always climbing',
    description:
      'From hiking the Tetons and Mount Rainier to documenting reusable components and QA steps, I look for practical ways to make each launch smoother than the last.',
  },
];

const StorySection: React.FC<StorySectionProps> = ({ standalone = false }) => {
  return (
    <section
      id="story"
      className={`relative bg-alpine-cream text-alpine-ink overflow-hidden ${
        standalone ? 'pt-28 pb-24' : 'py-24 md:py-32'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 alpine-grain opacity-[0.05]"
      />

      <div className="relative max-w-[1380px] mx-auto px-6 md:px-10 space-y-24 md:space-y-28">
        {/* Split-Screen Living Particle Portrait + Plain First-Person Bio */}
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
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-martech-700">
                About Me
              </p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-martech-700 leading-[1.02]">
                Connecting marketing platforms, customer data, and the web.
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-alpine-ink/85 leading-relaxed max-w-2xl">
              <p>
                I&apos;m Oscar Leal, a{' '}
                <strong className="font-semibold text-alpine-ink">
                  Marketing Technology Developer
                </strong>{' '}
                based in Dallas, TX. I currently work in{' '}
                <strong className="font-semibold text-alpine-ink">
                  Digital Operations at Capital One
                </strong>
                , supporting the{' '}
                <strong className="font-semibold text-alpine-ink">
                  B2B Financial Services Auto
                </strong>{' '}
                business by coding, QAing, and deploying email and mobile
                campaigns.
              </p>
              <p>
                Before Capital One, I worked as a{' '}
                <strong className="font-semibold text-alpine-ink">
                  Marketing Email Developer at Abercrombie &amp; Fitch
                </strong>
                , where I helped migrate global email and lifecycle workflows
                from Oracle Responsys to Cordial for 1M+ subscribers across four
                regions. I started my career on{' '}
                <strong className="font-semibold text-alpine-ink">
                  Oracle&apos;s Global Alliance Partner Marketing
                </strong>{' '}
                team supporting the Deloitte partnership and{' '}
                <span className="font-mono text-[15px] text-alpine-ink">
                  Oracle.com
                </span>{' '}
                microsites.
              </p>
              <p>
                Alongside my corporate work, I work directly with freelance
                clients to gather requirements, build Next.js sites, and connect
                tools like Klaviyo, Shopify, PostHog, and Stripe so small teams
                can run automated customer outreach without manual workarounds.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Experience Section with Date Fields & Rewritten Bullets */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-martech-700">
                Experience
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-alpine-ink mt-1">
                Experience at Capital One, Abercrombie &amp; Fitch and Oracle.
              </h3>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-alpine-ink/70">
              B2B Financial Services · B2C Retail · Direct Clients · Enterprise Tech
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAREER_ROLES.map((item) => (
              <article
                key={item.company}
                className={`p-6 sm:p-7 rounded-sm border flex flex-col justify-between gap-5 transition-colors ${
                  item.current
                    ? 'bg-white/90 border-martech-700/30 shadow-sm'
                    : 'bg-white/65 border-alpine-ink/12 hover:border-alpine-ink/25'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="relative w-12 h-12 shrink-0 flex items-center justify-center rounded bg-alpine-cream border border-alpine-ink/12 p-1.5">
                      {item.logo ? (
                        <Image
                          src={item.logo}
                          alt={item.logoAlt ?? `${item.company} logo`}
                          width={44}
                          height={44}
                          unoptimized={item.logo.endsWith('.svg')}
                          className="object-contain max-h-9 w-auto rounded-[3px]"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs font-semibold tracking-wider text-alpine-ink"
                        >
                          {item.monogram}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <p
                          className={`font-mono text-[10px] uppercase tracking-[0.15em] ${
                            item.current
                              ? 'text-martech-700 font-semibold'
                              : 'text-alpine-ink/70'
                          }`}
                        >
                          {item.context}
                        </p>
                        {item.dates && (
                          <span className="font-mono text-[11px] font-medium text-alpine-ink/75">
                            {item.dates}
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-semibold text-alpine-ink leading-snug mt-1">
                        {item.role}
                      </h4>
                      <p className="text-xs font-medium text-alpine-ink/70 mt-0.5">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 pt-1 border-t border-alpine-ink/10">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-alpine-ink/85 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-martech-700 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Credibility Band (replaces "3 Fortune 500") */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-alpine-ink/15">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-alpine-ink/70 mb-3">
              Scale
            </p>
            <p className="text-4xl sm:text-5xl font-bold tracking-tight text-alpine-ink">
              1M+
            </p>
            <p className="mt-2 text-sm text-alpine-ink/80 max-w-xs leading-relaxed">
              Subscribers reached across global retail sends and high-volume
              email and mobile channels.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-alpine-ink/70 mb-3">
              Range
            </p>
            <p className="text-4xl sm:text-5xl font-bold tracking-tight text-alpine-ink">
              B2B + B2C
            </p>
            <p className="mt-2 text-sm text-alpine-ink/80 max-w-xs leading-relaxed">
              Spanning commercial auto finance, enterprise partner marketing,
              global retail messaging, and direct client web launches.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-alpine-ink/70 mb-3">
              Track Record
            </p>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-alpine-ink leading-snug">
              Experience at Capital One, Abercrombie &amp; Fitch and Oracle
            </p>
            <p className="mt-2 text-sm text-alpine-ink/80 max-w-xs leading-relaxed">
              Hands-on delivery across enterprise marketing operations and
              independent client implementations.
            </p>
          </div>
        </div>

        {/* Skills Grouped into 4 Clear Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-martech-700">
              Skills
            </p>
            <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-alpine-ink leading-tight">
              Tools I use to connect web, data, and messaging.
            </h3>
            <p className="text-sm text-alpine-ink/80 leading-relaxed max-w-sm">
              Grouped across the platforms, APIs, front-end code, and analytics
              I work with in production.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="p-6 sm:p-7 rounded-sm bg-white/75 border border-alpine-ink/12 space-y-4 hover:border-martech-700/40 transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-mono text-xs font-medium text-martech-700">
                    {group.num}
                  </span>
                  <h4 className="text-xl font-semibold tracking-tight text-alpine-ink">
                    {group.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full border border-alpine-ink/15 bg-alpine-cream/80 font-mono text-xs text-alpine-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brands & Clients Clearly Separated by Relationship */}
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-martech-700">
              Employers, Campaigns &amp; Clients
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-alpine-ink">
              Where I&apos;ve shipped work
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-alpine-ink/75">
                Employers &amp; Employer Brand / Campaign Work
              </p>
              <div className="flex flex-wrap gap-2.5">
                {EMPLOYER_WORK_BRANDS.map((entry) => (
                  <span
                    key={entry.name}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-alpine-ink/15 bg-white/70 text-sm font-medium text-alpine-ink"
                  >
                    <span>{entry.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-martech-700">
                      {entry.relationship}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-alpine-ink/75">
                Direct Clients
              </p>
              <div className="flex flex-wrap gap-2.5">
                {DIRECT_CLIENTS.map((client) => (
                  <span
                    key={client}
                    className="px-4 py-2 rounded-full border border-martech-700/25 bg-white/85 text-sm font-medium text-alpine-ink"
                  >
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Principles (01 - 03) */}
        <div className="space-y-10">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-martech-700">
              How I Work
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
                <span className="font-mono text-xs font-medium text-martech-700">
                  {principle.num}
                </span>
                <h4 className="text-xl font-semibold tracking-tight text-alpine-ink">
                  {principle.title}
                </h4>
                <p className="text-sm text-alpine-ink/80 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

          {!standalone && (
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-martech-700 hover:text-alpine-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-martech-700 rounded-sm"
              >
                <span>Want to talk about a role or implementation? Let&apos;s connect</span>
                <IoArrowForward aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StorySection;
