'use client';

import React from 'react';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const ResponsysToCordialPage = () => {
  return (
    <CaseStudyShell
      kicker="Enterprise Platform Migration"
      // TODO: Confirm exact migration year/date range for Abercrombie & Fitch Co.
      year="2024 – 2025"
      title="Abercrombie & Fitch: Oracle Responsys to Cordial Migration"
      hook="Migrating global email, mobile messaging, and lifecycle workflows across Abercrombie & Fitch and Hollister while reaching 1M+ subscribers in four regions."
      meta={[
        { label: 'Employer', value: 'Abercrombie & Fitch Co.' },
        // TODO: Confirm exact official title at A&F (2026 resume lists "Marketing Email Developer")
        { label: 'Role', value: 'Marketing Email Developer' },
        { label: 'Brands', value: 'A&F Adults · A&F Kids · Hollister' },
        { label: 'Markets', value: 'USCAN · EUUK · DE · MX' },
      ]}
      heroImage={{
        src: '/martech/orchestration/AF_V2.webp',
        alt: 'Abercrombie & Fitch and Hollister lifecycle orchestration workflow built in Cordial',
      }}
      sections={[
        {
          eyebrow: 'Problem',
          title: 'Moving high-volume global messaging off Oracle Responsys without disrupting live sends',
          paragraphs: [
            // TODO: Add specific non-confidential business or technical reasons A&F moved from Oracle Responsys to Cordial.
            'Abercrombie & Fitch Co. transitioned its customer messaging operations from Oracle Responsys to Cordial across Abercrombie Adults, Abercrombie Kids, and Hollister. During and after the platform transition, marketing teams still had to ship daily promotional campaigns, partnership drops, and automated lifecycle journeys for more than 1M global subscribers across USCAN, EUUK, Germany, and Mexico.',
            'The technical priority was keeping data integrity and security intact, maintaining compatibility with existing campaign workflows, and ensuring reliable cross-client rendering and delivery as lifecycle automation expanded inside Cordial.',
          ],
        },
        {
          eyebrow: 'My role',
          title: 'Technical partner across marketing, design, analytics, and Cordial engineers',
          paragraphs: [
            'As a Marketing Email Developer, I played a key role in the Oracle Responsys to Cordial migration and day-to-day platform operations. I worked directly with Cordial platform engineers in sandbox environments, partnered with analytics and martech teams on audience data, and advised in-house designers on email layout constraints in Figma and Photoshop.',
            'When live campaign issues came up under tight promotional or event deadlines, I troubleshot template logic, segmentation rules, and rendering problems to unblock launches.',
          ],
        },
        {
          eyebrow: 'What I built',
          title: 'Templates, automated journeys, multi-channel modules, and internal tooling in Cordial',
          bullets: [
            {
              label: 'Responsive HTML, CSS & Smarty Email Systems',
              text: 'Built and QA’d responsive templates for 1M+ subscribers across four global regions (USCAN, EUUK, Germany, Mexico), validating rendering across 20+ desktop, webmail, and mobile clients in Email on Acid.',
            },
            {
              label: 'Multi-Brand First-Time Buyer Orchestration',
              text: 'Led content and workflow engineering for an automated first-time buyer journey across Abercrombie Adults and Hollister—featuring immediate dynamic promo codes, timed email follow-ups, mobile push branches, T1–T4 control/variant A/B testing, and real-time API purchase suppression.',
            },
            {
              label: 'Reusable Push, In-App & Retention Campaigns',
              text: 'Built modular HTML in-app messages and synchronized push templates for A&F Adults, A&F Kids, and Hollister; authored Cordial CMS scripting for personalized denim retention cohorts with batch-send pacing; and built zip-code and regional event targeting for A&F × NFL and Hollister × NCAA campaigns.',
            },
            {
              label: 'Internal Chrome Extension (Dev Team Quick Grabs)',
              text: 'Built a vanilla JavaScript Manifest V3 Chrome extension giving the development team one-click access to pre-validated CMS scripting patterns, brand headers, localized CTAs, and workspace links.',
            },
          ],
        },
        {
          eyebrow: 'How the systems connect',
          title: 'Customer data, dynamic CMS scripting, and real-time suppression across channels',
          paragraphs: [
            // TODO: Add any non-confidential details on how subscriber profiles, lists, or templates cut over from Oracle Responsys to Cordial.
            'Customer datasets and purchase cohorts from analytics are ingested and validated in Cordial alongside platform engineers. Templates written in HTML, CSS, and Smarty/Cordial CMS scripting pull customer names, purchase history, zip codes, regional language and currency rules, and dynamic promo codes at send time.',
            'Campaigns deploy in sync across email, mobile push, and in-app messaging. Inside automated journeys like the First-Time Buyer flow, sandbox-tested API endpoints monitor purchase events and suppress remaining messages the moment a customer completes a repeat order.',
          ],
          cards: [
            {
              title: '01 · Data Ingestion & Segmentation',
              body: 'Customer records, ad hoc regional lists, zip-code proximity segments, and prior-year purchase cohorts validated in Cordial with analytics and platform engineers.',
            },
            {
              title: '02 · Dynamic Template Rendering',
              body: 'Smarty and Cordial CMS scripting inject personalization, localized copy and currency across USCAN, EUUK, DE, and MX, and T1–T4 A/B test variants.',
            },
            {
              title: '03 · Cross-Client & Sandbox QA',
              body: 'Rendering verified across 20+ email clients in Email on Acid; API endpoints, promo code logic, and suppression rules validated in Cordial sandboxes before launch.',
            },
            {
              title: '04 · Multi-Channel Delivery & Suppression',
              body: 'Coordinated sends across email, iOS/Android push, and in-app modals with paced batch sends and real-time API suppression on repeat purchases.',
            },
          ],
        },
        {
          eyebrow: 'Result',
          title: 'Reliable multi-brand campaign delivery in Cordial at global scale',
          paragraphs: [
            // TODO: Add shareable quantitative migration results (e.g., template/journey count migrated, timeline, build-time savings, or deliverability/engagement metrics).
            'Promotional campaigns, partnership activations, and automated lifecycle journeys ran in production on Cordial for 1M+ subscribers across four global markets while preserving data integrity, workflow compatibility, and cross-client rendering quality.',
            'The internal Chrome extension I built outside sprint work was adopted across the engineering team as a standard workflow tool and helped onboard new developers faster with pre-validated CMS patterns.',
          ],
        },
        {
          eyebrow: 'What I learned',
          title: 'Cross-team alignment prevents high-volume migration blockers',
          paragraphs: [
            // TODO: Review and personalize this takeaway in your own words.
            'Working through a platform migration at enterprise volume showed me that technical reliability depends just as much on stakeholder communication as on clean markup. Testing dynamic promo logic, API endpoints, and suppression rules in sandboxes directly with vendor engineers—and giving designers clear guardrails on email constraints early—eliminates avoidable fire drills right before send.',
          ],
        },
      ]}
      galleryTitle="Production Sends Built in Cordial"
      galleryIntro="Examples of responsive email and mobile in-app assets shipped for Abercrombie & Fitch and Hollister in Cordial."
      gallery={[
        {
          src: '/martech/abercrombie/BFriday_Preview_Email.gif',
          alt: 'Abercrombie & Fitch Black Friday responsive HTML email preview',
          caption: 'A&F Black Friday High-Volume Email',
        },
        {
          src: '/martech/hollister/HCO_Mclaren_Preview_Email.gif',
          alt: 'Hollister and McLaren partnership responsive HTML email preview',
          caption: 'Hollister × McLaren Campaign Email',
        },
        {
          src: '/martech/push/IAM_Preview_Adults.gif',
          alt: 'Abercrombie Adults reusable HTML in-app message preview',
          caption: 'A&F Reusable HTML In-App Message',
        },
      ]}
      stack={[
        'Cordial',
        'Oracle Responsys',
        'HTML / CSS',
        'Smarty (PHP)',
        'API Suppression',
        'A/B Testing (T1–T4)',
        'Email on Acid',
        'Figma',
        'Adobe Photoshop',
        'Chrome Manifest V3',
      ]}
      nextProject={{
        title: 'Sí Se Puede (SISE)',
        subtitle: 'Direct client implementation: Next.js, Klaviyo, Shopify, PostHog & 10 email/SMS journeys',
        href: '/projects/si-se-puede',
      }}
    />
  );
};

export default ResponsysToCordialPage;
