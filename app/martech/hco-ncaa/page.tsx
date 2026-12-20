'use client';

import React from 'react';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const HcoNcaaPage = () => {
  return (
    <CaseStudyShell
      kicker="Partnership Campaigns"
      year="2025"
      title="Hollister × NCAA"
      hook="High-speed partnership sends across email and push, including a rapid-turn UT alma mater drop."
      meta={[
        { label: 'Brand', value: 'Hollister Co.' },
        { label: 'Partnership', value: 'HCO × NCAA' },
        { label: 'Channels', value: 'Email + Push Notifications' },
        { label: 'Highlight', value: 'UT Ad Hoc Event Activation' },
      ]}
      heroImage={{
        src: '/martech/hco-ncaa/HOLL_NCAA-Banner.WEBP',
        alt: 'Hollister x NCAA partnership banner',
      }}
      sections={[
        {
          eyebrow: 'Overview',
          title: 'Balancing planned drops with fast-moving campus moments',
          paragraphs: [
            'Supported Hollister’s high-visibility NCAA partnership from technical build through launch across both email and mobile push, ensuring creative storytelling shipped cleanly across clients and devices.',
            'Beyond scheduled partnership launches, I owned segmentation-driven ad hoc sends, including a rapid-turn University of Texas event push tied to my alma mater where speed, audience precision, and zero-defect QA mattered most.',
          ],
        },
        {
          eyebrow: 'Strategy & Execution',
          title: 'Segmentation and cross-channel sync',
          cards: [
            {
              title: 'Audience Definition',
              body: 'Combined eligibility filters, engagement signals, and regional criteria in Cordial so every campus drop hit the right audience.',
            },
            {
              title: 'Email + Push Alignment',
              body: 'Sequenced email sends and app push notifications together so subscribers received a cohesive campaign story.',
            },
            {
              title: 'Ad Hoc Event Turnaround',
              body: 'Prepped lists, built content, and shipped rapid-turn event triggers like the UT push without skipping quality checks.',
            },
            {
              title: 'Deliverability & Rendering QA',
              body: 'Validated responsive rendering, link integrity, and client compatibility across desktop and mobile inboxes.',
            },
          ],
        },
      ]}
      galleryTitle="Campaign Creative Examples"
      galleryIntro="Animated email builds and campus event push assets shipped for the Hollister × NCAA partnership."
      gallery={[
        {
          src: '/martech/hco-ncaa/NCAA-EMAIL_GIF.gif',
          alt: 'NCAA partnership email animation',
          caption: 'Animated NCAA Partnership Email',
        },
        {
          src: '/martech/hco-ncaa/NCAA_UT_ADHOC_EVENT.jpeg',
          alt: 'UT ad hoc event push creative',
          caption: 'UT Alma Mater Ad Hoc Push',
        },
        {
          src: '/martech/hco-ncaa/NCAA_FLORIDA_BBALL_EVENT.jpeg',
          alt: 'Florida basketball event push creative',
          caption: 'Florida Basketball Event Push',
        },
      ]}
      stack={[
        'HTML / CSS',
        'Cordial',
        'Email Marketing',
        'Push Notifications',
        'Audience Segmentation',
        'Cross-Platform QA',
      ]}
      nextProject={{
        title: '1M+ Scale Email Systems',
        subtitle: 'Global responsive email engineering for A&F & Hollister',
        href: '/martech/abercrombie',
      }}
    />
  );
};

export default HcoNcaaPage;
