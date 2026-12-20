'use client';

import React from 'react';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const AbercrombiePage = () => {
  return (
    <CaseStudyShell
      kicker="Enterprise Email Engineering"
      year="2024 / 2025"
      title="1M+ Scale Email Systems"
      hook="Pixel-accurate responsive HTML email architecture shipped across 4 global markets and 20+ clients."
      meta={[
        { label: 'Brands', value: 'Abercrombie & Fitch / Hollister' },
        { label: 'Audience', value: '1M+ Global Subscribers' },
        { label: 'Markets', value: 'USCAN · EUUK · DE · MX' },
        { label: 'Platform', value: 'Cordial · Figma · Email on Acid' },
      ]}
      heroImage={{
        src: '/martech/abercrombie/A&F.jpg',
        alt: 'Abercrombie & Fitch campaign hero',
      }}
      sections={[
        {
          eyebrow: 'Overview',
          title: 'Front-end precision inside the hardest rendering target on the web',
          paragraphs: [
            'Translating high-craft retail Figma mockups into responsive HTML emails for over a million subscribers requires ruthless attention to detail. I built, QA’d, and deployed high-stakes seasonal and partnership campaigns inside Cordial across Outlook, Gmail, Apple Mail, and mobile clients.',
            'Beyond template engineering, I managed customer data uploads, ad hoc segmentation lists, and regional localization, adapting language, pricing/currency, and compliance rules across USCAN, EUUK, Germany, and Mexico.',
          ],
        },
        {
          eyebrow: 'Engineering & Operations',
          title: 'What goes into a 1M+ send',
          cards: [
            {
              title: 'Cross-Client HTML/CSS',
              body: 'Hand-coded responsive email templates verified across 20+ desktop, webmail, and mobile clients with accessible markup and lean asset weight.',
            },
            {
              title: 'Multi-Region Localization',
              body: 'Deployed localized variants across USCAN, EUUK, Germany, and Mexico while keeping code maintainable and brand-consistent.',
            },
            {
              title: 'Audience Segmentation',
              body: 'Created ad hoc behavioral, demographic, and geographic lists so promotional campaigns targeted the highest-intent shoppers.',
            },
            {
              title: 'High-Volume QA Standards',
              body: 'Maintained strict pre-flight checks on rendering, tracking tags, links, and deliverability before releasing Black Friday and NFL drops.',
            },
          ],
        },
      ]}
      galleryTitle="Production Campaign Previews"
      galleryIntro="Live animated previews of high-traffic Abercrombie & Fitch and Hollister email builds."
      gallery={[
        {
          src: '/martech/abercrombie/NFL_Preview_Email.gif',
          alt: 'Abercrombie NFL campaign email preview',
          caption: 'A&F × NFL Campaign Email',
        },
        {
          src: '/martech/abercrombie/BFriday_Preview_Email.gif',
          alt: 'Abercrombie Black Friday email preview',
          caption: 'Black Friday Peak Volume Send',
        },
        {
          src: '/martech/abercrombie/Jeans_Preview_Email.gif',
          alt: 'Abercrombie Denim email preview',
          caption: 'Core Denim Seasonal Drop',
        },
      ]}
      stack={[
        'Responsive HTML',
        'CSS',
        'Cordial',
        'Figma',
        'Photoshop',
        'Email on Acid',
        'Global Localization',
        'Segmentation',
      ]}
      nextProject={{
        title: 'Denim Retention Campaign',
        subtitle: 'Multi-channel re-engagement powered by Cordial scripting',
        href: '/martech/denim',
      }}
    />
  );
};

export default AbercrombiePage;
