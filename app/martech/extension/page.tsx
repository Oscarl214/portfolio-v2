'use client';

import React from 'react';
import Image from 'next/image';
import CaseStudyShell from '@/app/componenets/case-study/CaseStudyShell';

const ExtensionPage = () => {
  return (
    <CaseStudyShell
      kicker="Developer Tooling"
      year="2025"
      title="Dev Team Quick Grabs"
      hook="One-click CMS snippets and QA shortcuts that cut repetitive campaign build friction."
      meta={[
        { label: 'Type', value: 'Internal Productivity Tool' },
        { label: 'Platform', value: 'Chrome Extension (Manifest V3)' },
        { label: 'Role', value: 'Creator & Solo Developer' },
        { label: 'Adoption', value: 'Standard Dev Team Workflow' },
      ]}
      customHero={
        <div className="rounded-sm border border-white/10 bg-gradient-to-br from-alpine-pine to-alpine-obsidian py-16 px-6 flex flex-col items-center text-center">
          <Image
            src="/martech/extension/extension-icon.png"
            alt="Dev Team Quick Grabs extension icon"
            width={108}
            height={108}
            className="rounded-2xl shadow-2xl border border-white/10 mb-6"
          />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-alpine-gold mb-2">
            Chrome Extension · Manifest V3 · Zero Framework Overhead
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-alpine-cream">
            Built outside sprint work. Adopted by the whole team.
          </h2>
        </div>
      }
      sections={[
        {
          eyebrow: 'The Bottleneck',
          title: 'Fixing death by a thousand copy-pastes',
          paragraphs: [
            'Across daily high-volume campaign builds, our engineering team was losing quiet pockets of time to repetitive friction: hunting through bookmarks for CMS boards, copying scripting blocks out of old emails, and looking up localized CTAs or typographic characters.',
            'On my own initiative, I built a lightweight Manifest V3 Chrome extension in vanilla JavaScript and Vite that keeps every verified link, CMS scripting template, brand header, and translation one click away inside the browser toolbar.',
          ],
        },
        {
          eyebrow: 'Capabilities',
          title: 'Everything needed inside one popup',
          cards: [
            {
              title: 'Quick Links Dashboard',
              body: 'Instant access to our CMS workspace, project boards, Figma files, documentation, and QA tools without bookmark sprawl.',
            },
            {
              title: 'Pre-Validated CMS Snippets',
              body: 'One-click clipboard copy for personalization logic, subject-line conditions, market splits, and tracking tags, preventing syntax errors before QA.',
            },
            {
              title: 'Brand Email Headers',
              body: 'Pre-formatted HTML header blocks for every brand and region so formatting stays consistent across sends.',
            },
            {
              title: 'Localized CTAs & Special Chars',
              body: 'Quick grabs for localized CTA translations and brand-compliant typographic characters (like curly apostrophes) with instant visual copy confirmation.',
            },
          ],
        },
        {
          eyebrow: 'Team Impact',
          title: 'Process engineering in action',
          bullets: [
            {
              label: 'Faster Builds',
              text: 'Eliminated repetitive tab-switching and manual code excavation from past campaigns.',
            },
            {
              label: 'Fewer Production Errors',
              text: 'Standardized, pre-tested CMS scripting patterns reduced syntax slips on sends reaching 1M+ subscribers.',
            },
            {
              label: 'Smoother Onboarding',
              text: 'New engineers got every team resource and verified snippet on day one instead of asking around in chat.',
            },
          ],
        },
      ]}
      stack={[
        'Vanilla JavaScript',
        'HTML / CSS',
        'Chrome Manifest V3',
        'Clipboard API',
        'Vite',
      ]}
      nextProject={{
        title: 'Hollister × NCAA',
        subtitle: 'Partnership campaigns & rapid-turn UT campus activation',
        href: '/martech/hco-ncaa',
      }}
    />
  );
};

export default ExtensionPage;
