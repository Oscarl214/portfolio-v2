'use client';

import React from 'react';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const HollisterPage = () => {
  return (
    <CaseStudyShell
      kicker="Global Email Systems"
      year="2024 / 2025"
      title="Hollister Email Campaigns"
      hook="High-energy responsive HTML campaigns crafted for 1M+ Gen Z subscribers across four global regions."
      meta={[
        { label: 'Client', value: 'Hollister Co.' },
        { label: 'Audience', value: '1M+ Subscribers' },
        { label: 'Markets', value: 'USCAN · EUUK · DE · MX' },
        { label: 'Role', value: 'Email Developer & QA Specialist' },
      ]}
      heroImage={{
        src: '/martech/hollister/hollister.jpg',
        alt: 'Hollister campaign showcase',
      }}
      sections={[
        {
          eyebrow: 'Overview',
          title: 'Translating brand energy into rock-solid mobile email',
          paragraphs: [
            'Built and QA’d responsive HTML email campaigns inside Cordial for Hollister’s global subscriber base, translating playful, motion-heavy Figma concepts (including Back to School, McLaren F1, and Black Friday) into fast-loading, mobile-first code.',
            'Alongside front-end email builds, I managed regional data lists, audience segmentation, and localized sends across USCAN, EUUK, Germany, and Mexico.',
          ],
        },
        {
          eyebrow: 'Technical Focus',
          title: 'Performance and craft at scale',
          cards: [
            {
              title: 'Mobile-First Gen Z UX',
              body: 'Engineered responsive layouts and compressed GIF/image assets so emails open fast and read crisply on phones.',
            },
            {
              title: '20+ Client Compatibility',
              body: 'Tested every template across Outlook, Gmail, Apple Mail, and dark-mode clients to protect layout integrity.',
            },
            {
              title: 'Regional Localization',
              body: 'Handled language adaptations, currency formatting, and regional compliance rules across four international markets.',
            },
            {
              title: 'Targeted Data Lists',
              body: 'Built and audited ad hoc segmentation queries to match each campaign drop to the most relevant demographic slice.',
            },
          ],
        },
      ]}
      galleryTitle="Hollister Email Previews"
      galleryIntro="Selected campaign builds from Hollister’s seasonal and partnership calendar."
      gallery={[
        {
          src: '/martech/hollister/HCO_B2S_Preview_Email.gif',
          alt: 'Hollister Back to School email preview',
          caption: 'Back to School Campaign',
        },
        {
          src: '/martech/hollister/HCO_Mclaren_Preview_Email.gif',
          alt: 'Hollister McLaren collaboration email preview',
          caption: 'Hollister × McLaren Drop',
        },
        {
          src: '/martech/hollister/HCO_BF_Preview_Email.gif',
          alt: 'Hollister Black Friday email preview',
          caption: 'Black Friday Peak Event',
        },
      ]}
      stack={[
        'HTML / CSS',
        'Cordial',
        'Responsive Email',
        'Figma',
        'Photoshop',
        'Localization',
        'Cross-Client QA',
      ]}
      nextProject={{
        title: 'Promotional Push & In-App',
        subtitle: 'Reusable mobile HTML push & in-app templates across 3 brands',
        href: '/martech/push',
      }}
    />
  );
};

export default HollisterPage;
