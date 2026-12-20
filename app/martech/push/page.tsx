'use client';

import React from 'react';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const PushPage = () => {
  return (
    <CaseStudyShell
      kicker="Mobile Lifecycle"
      year="2024 / 2025"
      title="Promotional Push & In-App"
      hook="Reusable HTML in-app modals and synchronized push systems engineered across three global brands."
      meta={[
        { label: 'Brands', value: 'A&F · A&F Kids · Hollister' },
        { label: 'Platforms', value: 'iOS & Android' },
        { label: 'Audience', value: '1M+ App Subscribers' },
        { label: 'Markets', value: 'USCAN · EUUK · DE · MX' },
      ]}
      heroImage={{
        src: '/martech/push/Brands.jpg',
        alt: 'Abercrombie, Kids, and Hollister brands',
      }}
      sections={[
        {
          eyebrow: 'Overview',
          title: 'One modular system serving three distinct brand voices',
          paragraphs: [
            'Collaborated with Cordial engineers and brand design partners to build reusable, responsive HTML in-app messages and promotional push templates spanning Abercrombie Adults, Abercrombie Kids, and Hollister.',
            'Every component was built for fast load times, strict iOS/Android rendering reliability, and coordinated launch timing alongside email campaigns across four international regions.',
          ],
        },
        {
          eyebrow: 'Craft & Scale',
          title: 'Key engineering pillars',
          cards: [
            {
              title: 'Cross-Brand Reusability',
              body: 'Architected modular HTML in-app templates that adapt rapidly to each brand’s typography, color system, and demographic voice.',
            },
            {
              title: 'iOS & Android Consistency',
              body: 'Verified layout scaling, touch targets, and visual polish across both major mobile ecosystems before release.',
            },
            {
              title: 'Email + Push Synchronization',
              body: 'Aligned send schedules with promotional email launches so customers received one coherent brand moment.',
            },
            {
              title: 'Regional Targeting',
              body: 'Managed ad hoc segmentation lists and localized copy across USCAN, EUUK, Germany, and Mexico.',
            },
          ],
        },
      ]}
      galleryTitle="In-App Message Previews"
      galleryIntro="Live animated previews of responsive HTML in-app messages built for A&F Kids, A&F Adults, and Hollister."
      gallery={[
        {
          src: '/martech/push/IAM_Preview_Kids.gif',
          alt: 'Abercrombie Kids in-app message preview',
          caption: 'Abercrombie Kids In-App Modal',
        },
        {
          src: '/martech/push/IAM_Preview_Adults.gif',
          alt: 'Abercrombie Adults in-app message preview',
          caption: 'Abercrombie Adults In-App Modal',
        },
        {
          src: '/martech/push/IAM_Preview_HCO.gif',
          alt: 'Hollister in-app message preview',
          caption: 'Hollister Co. In-App Modal',
        },
      ]}
      stack={[
        'HTML / CSS',
        'Cordial',
        'In-App Messaging',
        'Push Notifications',
        'iOS & Android QA',
        'Figma',
        'Regional Segmentation',
      ]}
      nextProject={{
        title: 'First-Time Buyer Journey',
        subtitle: 'Multi-brand lifecycle orchestration with API suppression',
        href: '/martech/orchestration',
      }}
    />
  );
};

export default PushPage;
