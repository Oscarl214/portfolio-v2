export type WorkCategory = 'all' | 'web-product' | 'campaigns' | 'tooling';

export interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  hook: string;
  summary: string;
  walkthrough: string[];
  category: Exclude<WorkCategory, 'all'>;
  extraCategories?: Exclude<WorkCategory, 'all'>[];
  categoryLabel: string;
  year: string;
  client: string;
  work: string;
  role: string;
  impact: string;
  image: string;
  previewGallery?: { src: string; caption: string }[];
  caseStudyUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  stack: string[];
}

export const WORK_CATEGORIES: { id: WorkCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web-product', label: 'Web & Products' },
  { id: 'campaigns', label: 'Campaigns & Lifecycle' },
  { id: 'tooling', label: 'Tooling' },
];

export const FEATURED_WORK: WorkItem[] = [
  {
    id: 'si-se-puede',
    title: 'Sí Se Puede (SISE)',
    subtitle: 'Landing Pages, Lifecycle Emails & Figma Design System',
    hook: 'End-to-end growth engine for a Dallas Latino-owned hydration brand with bilingual landing pages, 30 lifecycle emails & 10 SMS/MMS flows, and a WCAG-verified Figma design system.',
    summary:
      'Owned the digital growth architecture for Sí Se Puede (SISE) across web, CRM, and design systems. Shipped bilingual (EN/ES) Next.js 16 campaign landing pages wired to Shopify Admin GraphQL, Klaviyo, PostHog, and Google Calendar, backed by a tokenized 600px Figma email design system and 10 multi-channel lifecycle journeys.',
    walkthrough: [
      'Built a bilingual (EN/ES) Next.js 16 multi-surface landing page platform: Founders 240 live Shopify Admin GraphQL pre-order tracker (60s ISR), QR-driven event capture pages (La Bandera 5K, Mundial 5K, BMW Shakeout Run), and a Google Calendar-powered Community Run Hub with instant ?go=1 redirects.',
      'Engineered a server-side Klaviyo pipeline (/api/subscribe, /api/touchpoint, /api/founders-visit) with E.164 SMS normalization, 409 conflict resolution, per-event list routing, strict opt-in PostHog funnel attribution, and a k6 load test modeling 2,000+ finish-line QR scans.',
      'Architected the SISE Email Design System in Figma with 15 WCAG AA semantic color variables, 10 Archivo Black Italic & Inter type styles, 12 reusable component sets, and 30 HTML email templates + 10 SMS/MMS touchpoints across 10 automated lifecycle journeys and brand campaigns.',
    ],
    category: 'web-product',
    extraCategories: ['campaigns'],
    categoryLabel: 'Web, Email & Design System',
    year: '2026',
    client: 'Sí Se Puede (SISE)',
    work: 'Landing pages, Klaviyo lifecycle & Figma design system',
    role: 'Front-End, Email Architecture & Design Systems',
    impact: '4+ live surfaces · 30 emails + 10 SMS · 2k+ QR load-tested',
    image: '/projects/si-se-puede/sise-cover.png',
    previewGallery: [
      {
        src: '/projects/si-se-puede/figma-foundations.png',
        caption: 'Figma Design System: Tokens & Rules',
      },
      {
        src: '/projects/si-se-puede/figma-welcome-journey.png',
        caption: 'Welcome Series (4 Emails + 2 SMS)',
      },
      {
        src: '/projects/si-se-puede/figma-launch-campaign.png',
        caption: 'Meet SISE 3-Part Non-Buyer Series',
      },
    ],
    caseStudyUrl: '/projects/si-se-puede',
    liveUrl: 'https://www.sisepuedeshop.com/',
    githubUrl: 'https://github.com/sisepuede214/sisepuedelandingpage',
    stack: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS v4',
      'Figma Design Systems',
      'Klaviyo API',
      'Shopify GraphQL',
      'PostHog',
      'k6 Load Testing',
    ],
  },
  {
    id: 'tifo-market',
    title: 'Tifo Market',
    subtitle: 'Football Memorabilia E-Commerce',
    hook: 'Culture-driven Dallas football shop with scroll cinema and Stripe checkout.',
    summary:
      'Built a full-stack e-commerce platform for Dallas Tifo Market, pairing GSAP ScrollTrigger parallax, clip-path reveals, and Three.js motion with category browsing, persistent cart, and Stripe checkout.',
    walkthrough: [
      'Designed around how local football culture actually feels: high-energy matchday visuals up top, frictionless shopping underneath.',
      'Engineered scroll-driven motion with GSAP ScrollTrigger and infinite marquee galleries without sacrificing mobile speed.',
      'Connected live events, tournament promotions, and product drops into one conversion-focused storefront.',
    ],
    category: 'web-product',
    categoryLabel: 'Web & Product',
    year: '2026',
    client: 'Dallas Tifo Market',
    work: 'Full-stack e-commerce & motion',
    role: 'Design, Front-End, Motion, Stripe',
    impact: 'Live storefront & community hub',
    image: '/projects/tifo-market.jpg',
    liveUrl: 'https://www.dallastifomarket.com/',
    githubUrl: 'https://github.com/TifoHub/tifo-market',
    stack: ['Next.js', 'TypeScript', 'GSAP', 'Three.js', 'Stripe', 'TailwindCSS'],
  },
  {
    id: 'af-x-nfl',
    title: 'Abercrombie × NFL',
    subtitle: 'CeeDee Lamb Fort Worth Activation',
    hook: 'Geo-targeted email and push activation that packed a Fort Worth fan event.',
    summary:
      'Owned technical build and zip-code segmentation for the A&F × NFL collaboration, syncing email and mobile push moments so nearby fans received the right message before kickoff.',
    walkthrough: [
      'Translated creative direction into production-ready email and app push sends built for enterprise scale in Cordial.',
      'Built zip-code proximity segments around Fort Worth to reduce noise and target fans most likely to attend in person.',
      'Executed rapid QA and cross-channel timing checks under live event deadlines.',
    ],
    category: 'campaigns',
    categoryLabel: 'Campaign & Targeting',
    year: '2025',
    client: 'Abercrombie & Fitch × NFL',
    work: 'Email, push & zip-code segmentation',
    role: 'Marketing & Email Engineering, Cordial',
    impact: 'Successful Fort Worth activation',
    image: '/martech/af-x-nfl/Abercrombie-Fitch-x-NFL-Feat.jpg',
    previewGallery: [
      { src: '/martech/af-x-nfl/CD_EMAIL.png', caption: 'CeeDee Lamb Email Build' },
      { src: '/martech/af-x-nfl/CD_LAMB_EVENT_PUSH.png', caption: 'Geo-Targeted Event Push' },
      { src: '/martech/af-x-nfl/Superbowl Push.jpg', caption: 'Super Bowl Campaign Push' },
    ],
    caseStudyUrl: '/martech/af-x-nfl',
    stack: ['HTML/CSS', 'Cordial', 'Zip Segmentation', 'Push Notifications', 'Cross-Client QA'],
  },
  {
    id: 'orchestration',
    title: 'First-Time Buyer Journey',
    subtitle: 'Multi-Brand Lifecycle Orchestration',
    hook: 'Automated repeat-purchase journeys that know when to incentivize, and when to stop.',
    summary:
      'Partnered across martech, engineering, and Cordial teams to ship a multi-channel first-time buyer lifecycle for Abercrombie & Hollister with T1 to T4 A/B variants and real-time purchase suppression.',
    walkthrough: [
      'Sequenced immediate welcome promos, timed follow-ups, and triggered push branches across two global retail brands.',
      'Integrated T1 to T4 control and variant paths so marketing could continuously test offer cadence and messaging.',
      'Wired API-driven suppression logic to halt messages the moment a customer completes a repeat purchase.',
    ],
    category: 'campaigns',
    categoryLabel: 'Lifecycle Systems',
    year: '2025',
    client: 'Abercrombie & Hollister',
    work: 'Lifecycle automation & A/B testing',
    role: 'Content Engineering, API Logic, QA',
    impact: 'Live multi-brand automated journey',
    image: '/martech/orchestration/AF_V2.webp',
    caseStudyUrl: '/martech/orchestration',
    stack: ['Cordial', 'API Suppression', 'A/B Testing', 'Email & Push', 'Lifecycle Strategy'],
  },
  {
    id: 'pintech-collective',
    title: 'Pintech Collective',
    subtitle: 'Robotic Automation B2B Platform',
    hook: 'Translating complex industrial robotic automation into a sharp B2B lead engine.',
    summary:
      'Engineered a high-speed marketing and lead-generation site for Pintech Collective, pairing crisp technical storytelling, responsive performance, and conversion-focused architecture.',
    walkthrough: [
      'Distilled specialized robotic automation systems into clear, scannable value propositions for industrial buyers.',
      'Built a fast static Next.js + TypeScript front-end with Framer Motion transitions and AWS S3 media delivery.',
      'Structured clear inquiry pathways to convert high-intent manufacturing traffic into qualified leads.',
    ],
    category: 'web-product',
    categoryLabel: 'B2B Web',
    year: '2025',
    client: 'Pintech Collective',
    work: 'Marketing site & lead generation',
    role: 'Front-End Engineering, Motion, UX',
    impact: 'Live B2B lead generation platform',
    image: '/projects/pintech.jpg',
    liveUrl: 'https://www.pintechcollective.com/',
    stack: ['Next.js', 'TypeScript', 'TailwindCSS', 'Framer Motion', 'AWS S3', 'Vercel'],
  },
  {
    id: 'dev-extension',
    title: 'Dev Team Quick Grabs',
    subtitle: 'Internal Engineering Chrome Extension',
    hook: 'One-click CMS snippets and QA shortcuts that eliminated repetitive build errors.',
    summary:
      'Identified daily friction across our campaign dev team and built a zero-framework Manifest V3 Chrome extension putting validated CMS logic, brand headers, and localized CTAs one click away.',
    walkthrough: [
      'Replaced bookmark hunting and manual copy-pasting from past campaigns with a clean, color-coded toolbar popup.',
      'Pre-validated CMS scripting patterns for personalization, market splits, and tracking tags to cut syntax slips.',
      'Adopted by the full engineering team as a standard workflow tool and onboarding accelerator.',
    ],
    category: 'tooling',
    categoryLabel: 'Developer Tooling',
    year: '2025',
    client: 'Internal Engineering Team',
    work: 'Chrome Extension (Manifest V3)',
    role: 'Creator & Solo Developer',
    impact: 'Adopted team-wide for faster builds',
    image: '/martech/extension/extensions-chrome.jpg',
    caseStudyUrl: '/martech/extension',
    stack: ['JavaScript', 'Manifest V3', 'Chrome APIs', 'Clipboard API', 'Vite'],
  },
  {
    id: 'enterprise-email',
    title: '1M+ Scale Email Systems',
    subtitle: 'Abercrombie & Hollister Global Sends',
    hook: 'Pixel-accurate HTML email architecture shipped across 4 global regions and 20+ clients.',
    summary:
      'Engineered and QA’d responsive email campaigns from Figma mockups for 1M+ subscribers across USCAN, EUUK, Germany, and Mexico, balancing visual craft with strict inbox rendering.',
    walkthrough: [
      'Translated Figma campaigns (Black Friday, NFL, McLaren, Back to School) into clean, accessible responsive HTML.',
      'Tested across 20+ clients including Outlook, Gmail, and Apple Mail while optimizing payload and deliverability.',
      'Managed localized copy, currency rules, and ad hoc segmentation lists across four international markets.',
    ],
    category: 'campaigns',
    categoryLabel: 'Email Engineering',
    year: '2024 / 2025',
    client: 'Abercrombie & Fitch / Hollister',
    work: 'Global responsive HTML email',
    role: 'Email Developer & QA Specialist',
    impact: '1M+ subscribers · 4 global markets',
    image: '/martech/abercrombie/A&F.jpg',
    previewGallery: [
      { src: '/martech/abercrombie/NFL_Preview_Email.gif', caption: 'A&F NFL Campaign' },
      { src: '/martech/abercrombie/BFriday_Preview_Email.gif', caption: 'A&F Black Friday' },
      { src: '/martech/hollister/HCO_Mclaren_Preview_Email.gif', caption: 'Hollister × McLaren' },
    ],
    caseStudyUrl: '/martech/abercrombie',
    stack: ['HTML', 'CSS', 'Cordial', 'Figma', 'Email on Acid', 'Localization'],
  },
  {
    id: 'hco-ncaa',
    title: 'Hollister × NCAA',
    subtitle: 'Partnership & Campus Activations',
    hook: 'High-speed partnership sends across email and push, including a UT campus drop.',
    summary:
      'Built responsive campaign templates and audience logic for Hollister’s NCAA partnership, balancing planned seasonal launches with rapid-turn ad hoc campus activations.',
    walkthrough: [
      'Aligned email builds and mobile push triggers so seasonal partnership drops landed cohesively across channels.',
      'Built eligibility and regional audience filters to keep event-driven sends tightly relevant.',
      'Turned around an ad hoc University of Texas event push from list prep to validated send without sacrificing QA.',
    ],
    category: 'campaigns',
    categoryLabel: 'Partnership Campaigns',
    year: '2025',
    client: 'Hollister × NCAA',
    work: 'Email, push & ad hoc segmentation',
    role: 'Campaign Engineering & Audience Logic',
    impact: 'Multi-campus partnership execution',
    image: '/martech/hco-ncaa/HOLL_NCAA-Banner.WEBP',
    previewGallery: [
      { src: '/martech/hco-ncaa/NCAA-EMAIL_GIF.gif', caption: 'Animated NCAA Email' },
      { src: '/martech/hco-ncaa/NCAA_UT_ADHOC_EVENT.jpeg', caption: 'UT Ad Hoc Event Push' },
      { src: '/martech/hco-ncaa/NCAA_FLORIDA_BBALL_EVENT.jpeg', caption: 'Florida Basketball Push' },
    ],
    caseStudyUrl: '/martech/hco-ncaa',
    stack: ['HTML/CSS', 'Cordial', 'Audience Segmentation', 'Push', 'Email QA'],
  },
  {
    id: 'vida-bebidas',
    title: 'Vida Bebidas',
    subtitle: 'Full-Stack Event Booking Platform',
    hook: 'A conversion-first booking site that turns event inquiries into confirmed calendars.',
    summary:
      'Built a full-stack booking platform for a mobile bartending service, pairing hero video storytelling and client proof with an automated Prisma + MongoDB + NodeMailer inquiry pipeline.',
    walkthrough: [
      'Framed the service around trust with an editorial hero video, transparent service framing, and client reviews.',
      'Engineered an end-to-end booking workflow backed by Prisma, MongoDB, and automated email confirmations via NodeMailer.',
      'Removed manual DM friction so event hosts can inquire and lock in dates in under two minutes.',
    ],
    category: 'web-product',
    categoryLabel: 'Web & Conversion',
    year: '2024',
    client: 'Vida Bebidas',
    work: 'Full-stack booking platform',
    role: 'Design, Full-Stack, Automated Emails',
    impact: 'Automated lead capture & booking flow',
    image: '/projects/vida-bebidas.jpg',
    liveUrl: 'https://vida-bebidas-project.vercel.app/',
    githubUrl: 'https://github.com/Oscarl214/VidaBebidasProject-',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'MongoDB', 'NodeMailer', 'Framer Motion'],
  },
];
