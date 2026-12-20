'use client';

import React from 'react';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const OrchestrationPage = () => {
  return (
    <CaseStudyShell
      kicker="Lifecycle Systems"
      year="2025"
      title="First-Time Buyer Journey"
      hook="Multi-brand lifecycle automation that drives repeat purchases and knows when to stop messaging."
      meta={[
        { label: 'Brands', value: 'Abercrombie & Hollister' },
        { label: 'Scope', value: 'Multi-Brand · Email + Push' },
        { label: 'Testing', value: 'T1 to T4 Control & Variants' },
        { label: 'Status', value: 'Live in Production' },
      ]}
      heroImage={{
        src: '/martech/orchestration/AF_V2.webp',
        alt: 'First-Time Buyer Orchestration workflow visual',
      }}
      sections={[
        {
          eyebrow: 'Overview',
          title: 'Bridging marketing strategy and lifecycle engineering',
          paragraphs: [
            'Partnered across martech, engineering, design, and Cordial teams to implement an automated first-time buyer journey for both Abercrombie Adults and Hollister, turning first orders into repeat customer relationships.',
            'The system starts with an immediate welcome email carrying a dynamic promotional code, branches into timed email follow-ups and app push triggers, tests messaging across T1 to T4 control/variant paths, and automatically suppresses messages the moment a customer buys again.',
          ],
        },
        {
          eyebrow: 'Journey Architecture',
          title: 'Five stages of the automated flow',
          bullets: [
            {
              label: '01 · Immediate Welcome',
              text: 'Triggers right after a customer’s first purchase with a dynamic promo code tailored to incentivize a quick second visit.',
            },
            {
              label: '02 · Timed Follow-Ups',
              text: 'Delivers strategically spaced email reminders to build urgency without fatiguing new buyers.',
            },
            {
              label: '03 · T1 to T4 A/B Testing',
              text: 'Splits later touches across control and variant paths so marketing can continuously measure which offers and cadences convert best.',
            },
            {
              label: '04 · Push Reinforcement',
              text: 'Triggers a coordinated mobile push branch after the initial email to catch app users across channels.',
            },
            {
              label: '05 · Real-Time API Suppression',
              text: 'Monitors live purchase events via API and halts the remaining sequence immediately once a repeat order completes.',
            },
          ],
        },
        {
          eyebrow: 'Contributions',
          title: 'How I bridged the teams',
          cards: [
            {
              title: 'Multi-Brand Content Engineering',
              body: 'Built email templates and push creatives for both Abercrombie Adults and Hollister while preserving each brand’s distinct identity.',
            },
            {
              title: 'Sandbox Testing with Cordial',
              body: 'Worked directly with Cordial engineers across sandbox environments to validate dynamic promo code logic, API endpoints, and suppression rules.',
            },
            {
              title: 'Experimentation Readiness',
              body: 'Structured reusable content modules across T1 to T4 variants so future tests could launch quickly with clean attribution.',
            },
            {
              title: 'Scalable Foundation',
              body: 'Shipped a live production orchestration framework designed to extend cleanly across additional brands and customer cohorts.',
            },
          ],
        },
      ]}
      stack={[
        'Cordial',
        'API Integration',
        'Suppression Logic',
        'A/B Testing (T1 to T4)',
        'HTML / CSS Email',
        'Push Notifications',
        'Lifecycle Automation',
      ]}
      nextProject={{
        title: 'Dev Team Quick Grabs',
        subtitle: 'Internal Manifest V3 Chrome extension adopted team-wide',
        href: '/martech/extension',
      }}
    />
  );
};

export default OrchestrationPage;
