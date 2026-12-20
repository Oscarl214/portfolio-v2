'use client';

import React from 'react';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const AfXNflPage = () => {
  return (
    <CaseStudyShell
      kicker="Campaign & Targeting"
      year="2025"
      title="Abercrombie × NFL"
      hook="Geo-targeted email and push activation that packed a Fort Worth CeeDee Lamb fan event."
      meta={[
        { label: 'Collaboration', value: 'Abercrombie & Fitch × NFL' },
        { label: 'Highlight', value: 'CeeDee Lamb Event' },
        { label: 'Targeting', value: 'Zip-Code Segmentation' },
        { label: 'Outcome', value: 'Successful Fort Worth Activation' },
      ]}
      heroImage={{
        src: '/martech/af-x-nfl/Abercrombie-Fitch-x-NFL-Feat.jpg',
        alt: 'Abercrombie & Fitch x NFL collaboration banner',
      }}
      sections={[
        {
          eyebrow: 'Overview',
          title: 'Right creative, right zip codes, right kickoff window',
          paragraphs: [
            'During the Abercrombie & Fitch × NFL collaboration, I engineered and deployed campaign experiences across both email and mobile push tied to marquee football moments, translating creative direction into reliable, scale-ready assets in Cordial.',
            'A personal favorite was the CeeDee Lamb Fort Worth event activation. As a Cowboys fan, pairing precise zip-code audience strategy with rapid operational execution to fill a local Texas activation brought my work and my life full circle.',
          ],
        },
        {
          eyebrow: 'Execution',
          title: 'What I owned',
          bullets: [
            {
              label: 'Email & Push Builds',
              text: 'Coded and QA’d responsive collaboration emails and mobile push sends for NFL drops and event promotions.',
            },
            {
              label: 'Zip-Code Proximity Targeting',
              text: 'Built geographic audience segments around Fort Worth to prioritize nearby fans most likely to attend in person and reduce noise for out-of-market subscribers.',
            },
            {
              label: 'Cross-Channel Sync',
              text: 'Coordinated email and push launch timing so recipients received unified messaging leading up to and during the event window.',
            },
            {
              label: 'Event-Speed QA',
              text: 'Verified audience logic, rendering accuracy, and send readiness under tight live-event deadlines.',
            },
          ],
        },
        {
          eyebrow: 'Strategy',
          title: 'Zip-code segmentation in practice',
          cards: [
            {
              title: 'Geo-Based Relevance',
              body: 'Filtered target cohorts by zip code so local event notifications reached customers within realistic driving distance of the Fort Worth store.',
            },
            {
              title: 'Signal Over Noise',
              body: 'Kept national lists focused on broad NFL collection drops while reserving location-specific pushes strictly for local fans.',
            },
            {
              title: 'Coordinated Timing',
              body: 'Aligned pre-event email awareness with timely day-of push reminders to maximize turnout.',
            },
            {
              title: 'Confident Deployment',
              body: 'Ran final segment count audits and cross-client rendering checks before launch so the activation ran without friction.',
            },
          ],
        },
      ]}
      galleryTitle="Campaign Creative Examples"
      galleryIntro="Selected email and push assets from the A&F × NFL collaboration, including the CeeDee Lamb Fort Worth activation and Super Bowl push."
      gallery={[
        {
          src: '/martech/af-x-nfl/CD_EMAIL.png',
          alt: 'CeeDee Lamb email creative',
          caption: 'CeeDee Lamb Collaboration Email',
        },
        {
          src: '/martech/af-x-nfl/CD_LAMB_EVENT_PUSH.png',
          alt: 'CeeDee Lamb Fort Worth event push',
          caption: 'Fort Worth Geo-Targeted Event Push',
        },
        {
          src: '/martech/af-x-nfl/Superbowl Push.jpg',
          alt: 'Super Bowl push creative',
          caption: 'Super Bowl Campaign Push',
        },
      ]}
      stack={[
        'HTML / CSS',
        'Cordial',
        'Zip-Code Segmentation',
        'Push Notifications',
        'Email Marketing',
        'Cross-Platform QA',
      ]}
      nextProject={{
        title: 'First-Time Buyer Journey',
        subtitle: 'Multi-brand lifecycle orchestration with API suppression',
        href: '/martech/orchestration',
      }}
    />
  );
};

export default AfXNflPage;
