'use client';

import React from 'react';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const DenimRetentionPage = () => {
  return (
    <CaseStudyShell
      kicker="Lifecycle & Personalization"
      year="2025"
      title="Denim Retention Campaign"
      hook="Multi-channel re-engagement turning previous-year denim buyers back into active shoppers."
      meta={[
        { label: 'Scope', value: 'Email · Push · In-App · Media' },
        { label: 'Audience', value: 'Previous-Year Denim Buyers' },
        { label: 'Platform', value: 'Cordial CMS & Scripting' },
        { label: 'Role', value: 'Lead Content & Data Engineer' },
      ]}
      heroImage={{
        src: '/martech/denim/Denim.jpg',
        alt: 'Denim retention campaign visual',
      }}
      sections={[
        {
          eyebrow: 'Overview',
          title: 'Coordinating data, scripting, and creative across teams',
          paragraphs: [
            'Led content engineering and data integration for a large-scale retention initiative targeting customers who bought denim the prior year but had gone quiet. The campaign spanned analytics, Cordial engineering, media content, and martech.',
            'Using custom CMS scripting inside Cordial, I wired dynamic customer name insertion, segmented purchase cohorts, batch-send pacing, and automatic suppression rules so messages felt personal across email, push, and in-app channels.',
          ],
        },
        {
          eyebrow: 'Workflow',
          title: 'From raw analytics list to personalized multi-channel send',
          bullets: [
            {
              label: '01 · Data Upload & Validation',
              text: 'Partnered with analytics and Cordial engineers to ingest and verify prior-year denim purchaser datasets cleanly.',
            },
            {
              label: '02 · Dynamic CMS Scripting',
              text: 'Authored custom Cordial scripting logic to inject customer names and tailored denim recommendations across templates.',
            },
            {
              label: '03 · Cohort Segmentation',
              text: 'Built CMS audience queries filtering by purchase history, engagement tier, and channel eligibility.',
            },
            {
              label: '04 · Batch Send & Suppression',
              text: 'Implemented paced batch sends and exclusion rules to suppress recent buyers and protect deliverability.',
            },
          ],
        },
        {
          eyebrow: 'Channels',
          title: 'Unified personalization across three surfaces',
          cards: [
            {
              title: 'Responsive Email',
              body: 'Personalized denim recommendations and re-engagement incentives tested across major email clients.',
            },
            {
              title: 'Push Notifications',
              body: 'Concise, timely mobile nudges synced with email drops to capture app users immediately.',
            },
            {
              title: 'In-App Messaging',
              body: 'Dynamic on-session prompts surfacing tailored denim picks while shoppers actively browsed.',
            },
            {
              title: 'Cross-Team Alignment',
              body: 'Acted as the central technical coordinator between analytics, media, martech, and Cordial engineers.',
            },
          ],
        },
      ]}
      stack={[
        'Cordial Scripting',
        'HTML / CSS',
        'Dynamic Personalization',
        'Audience Segmentation',
        'Email',
        'Push',
        'In-App Messaging',
        'Batch Sends',
      ]}
      nextProject={{
        title: 'Abercrombie × NFL',
        subtitle: 'CeeDee Lamb Fort Worth geo-targeted activation',
        href: '/martech/af-x-nfl',
      }}
    />
  );
};

export default DenimRetentionPage;
