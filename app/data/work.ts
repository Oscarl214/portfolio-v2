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
  imageAlt: string;
  previewGallery?: { src: string; caption: string; alt?: string }[];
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
    subtitle: 'Client Implementation: Next.js, Klaviyo, Shopify & PostHog',
    hook: 'Bilingual Next.js landing pages wired to Klaviyo, Shopify, PostHog, and 10 email/SMS journeys for a Dallas hydration brand.',
    summary:
      'I worked directly with Sí Se Puede (SISE) from requirements through launch to ship bilingual (EN/ES) Next.js 16 landing pages connected to Shopify Admin GraphQL, Klaviyo, PostHog, and Google Calendar, along with a WCAG AA Figma email design system and 30 email + 10 SMS/MMS templates.',
    walkthrough: [
      'Built a bilingual (EN/ES) Next.js 16 multi-surface landing page platform: Founders 240 live Shopify Admin GraphQL pre-order tracker (60s ISR), QR-driven event capture pages (La Bandera 5K, Mundial 5K, BMW Shakeout Run), and a Google Calendar-powered Community Run Hub with instant ?go=1 redirects.',
      'Built server-side Klaviyo routes (/api/subscribe, /api/touchpoint, /api/founders-visit) with E.164 SMS normalization, 409 conflict patching, per-event list routing, opt-in PostHog funnel tracking, and a k6 load test modeling 2,000+ finish-line QR scans.',
      'Created the SISE Email Design System in Figma with 15 WCAG AA semantic color variables, 10 typography styles, 12 reusable component sets, and 30 HTML email templates + 10 SMS/MMS touchpoints across 10 automated flows and campaigns.',
    ],
    category: 'web-product',
    extraCategories: ['campaigns'],
    categoryLabel: 'Client Implementation',
    year: '2026',
    client: 'Sí Se Puede (SISE) · Direct Client',
    work: 'Landing pages, Klaviyo/Shopify/PostHog & email system',
    role: 'Freelance Developer',
    impact: '4+ live surfaces · 30 emails + 10 SMS · k6 load-tested',
    image: '/projects/si-se-puede/sise-cover.png',
    imageAlt:
      'Sí Se Puede Limón hydration tub and shaker bottle photographed on a running track',
    previewGallery: [
      {
        src: '/projects/si-se-puede/figma-foundations.png',
        caption: 'Figma Design System: Tokens & Rules',
        alt: 'SISE Figma design system foundations board showing WCAG AA color tokens and typography rules',
      },
      {
        src: '/projects/si-se-puede/figma-welcome-journey.png',
        caption: 'Welcome Series (4 Emails + 2 SMS)',
        alt: 'SISE Welcome Series board displaying 4 HTML email templates and 2 SMS touchpoints',
      },
      {
        src: '/projects/si-se-puede/figma-launch-campaign.png',
        caption: 'Meet SISE 3-Part Non-Buyer Series',
        alt: 'Meet SISE 3-part non-buyer email campaign templates in Figma',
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
    id: 'enterprise-email',
    title: 'Abercrombie & Fitch: Responsys to Cordial',
    subtitle: 'Enterprise ESP Migration & 1M+ Global Sends',
    hook: 'Migrating responsive HTML/Smarty email, mobile messaging, and lifecycle workflows from Oracle Responsys to Cordial across 4 global regions.',
    summary:
      'I played a key role in migrating Abercrombie & Fitch and Hollister campaigns from Oracle Responsys to Cordial for 1M+ subscribers across USCAN, EUUK, Germany, and Mexico—maintaining data integrity, cross-client rendering across 20+ email clients, and automated lifecycle delivery.',
    walkthrough: [
      'Rebuilt and QA’d responsive HTML, CSS, and Smarty templates across 20+ desktop, webmail, and mobile clients in Email on Acid while managing localization across USCAN, EUUK, Germany, and Mexico.',
      'Partnered with Cordial engineers, analytics, martech, and in-house designers to test dynamic promo codes, API endpoints, and real-time purchase suppression in sandboxes before launch.',
      'Troubleshot live campaign issues to unblock sends and built an internal Chrome extension with pre-validated CMS snippets adopted team-wide.',
    ],
    category: 'campaigns',
    categoryLabel: 'ESP Migration Case Study',
    year: '2024 / 2025',
    client: 'Abercrombie & Fitch / Hollister (Employer)',
    work: 'Oracle Responsys to Cordial migration & global email',
    role: 'Marketing Email Developer',
    impact: '1M+ subscribers · 4 global markets',
    image: '/martech/abercrombie/A&F.jpg',
    imageAlt: 'Abercrombie & Fitch global promotional email campaign hero visual',
    previewGallery: [
      {
        src: '/martech/abercrombie/NFL_Preview_Email.gif',
        caption: 'A&F NFL Campaign',
        alt: 'Animated preview of Abercrombie & Fitch NFL promotional email',
      },
      {
        src: '/martech/abercrombie/BFriday_Preview_Email.gif',
        caption: 'A&F Black Friday',
        alt: 'Animated preview of Abercrombie & Fitch Black Friday promotional email',
      },
      {
        src: '/martech/hollister/HCO_Mclaren_Preview_Email.gif',
        caption: 'Hollister × McLaren',
        alt: 'Animated preview of Hollister and McLaren partnership email',
      },
    ],
    caseStudyUrl: '/martech/responsys-to-cordial',
    stack: ['Cordial', 'Oracle Responsys', 'HTML', 'CSS', 'Smarty', 'Figma', 'Email on Acid'],
  },
  {
    id: 'tifo-market',
    title: 'Tifo Market',
    subtitle: 'Football Memorabilia E-Commerce',
    hook: 'Direct client e-commerce storefront for a Dallas football memorabilia community with Stripe checkout.',
    summary:
      'I built a full-stack e-commerce site for Dallas Tifo Market, combining scroll-driven motion in GSAP and Three.js with category browsing, a persistent shopping cart, and Stripe checkout.',
    walkthrough: [
      'Gathered requirements with the client to pair local matchday visuals with a fast, straightforward shopping flow.',
      'Built scroll-driven transitions with GSAP ScrollTrigger and marquee galleries while keeping mobile load times responsive.',
      'Connected event listings, tournament promotions, and product drops into one storefront backed by Stripe.',
    ],
    category: 'web-product',
    categoryLabel: 'Web & Product',
    year: '2026',
    client: 'Dallas Tifo Market · Direct Client',
    work: 'Full-stack e-commerce & Stripe integration',
    role: 'Freelance Developer',
    impact: 'Live storefront & community hub',
    image: '/projects/tifo-market.jpg',
    imageAlt: 'Dallas Tifo Market football memorabilia e-commerce storefront preview',
    liveUrl: 'https://www.dallastifomarket.com/',
    githubUrl: 'https://github.com/TifoHub/tifo-market',
    stack: ['Next.js', 'TypeScript', 'GSAP', 'Three.js', 'Stripe', 'TailwindCSS'],
  },
  {
    id: 'af-x-nfl',
    title: 'Abercrombie × NFL',
    subtitle: 'CeeDee Lamb Fort Worth Activation',
    hook: 'Geo-targeted email and push campaign in Cordial built around Fort Worth zip codes.',
    summary:
      'I handled technical email/push builds and zip-code segmentation for the A&F × NFL campaign, coordinating email and mobile push timing so nearby Fort Worth fans received timely event details.',
    walkthrough: [
      'Translated creative direction into responsive email and mobile push builds inside Cordial.',
      'Built zip-code proximity segments around Fort Worth to reach nearby fans and avoid noisy national sends.',
      'Completed audience audits, cross-client QA, and send-timing checks under live event deadlines.',
    ],
    category: 'campaigns',
    categoryLabel: 'Campaign & Targeting',
    year: '2025',
    client: 'Abercrombie & Fitch × NFL (Employer Campaign)',
    work: 'Email, push & zip-code segmentation',
    role: 'Marketing Email Developer',
    impact: 'Coordinated Fort Worth fan activation',
    image: '/martech/af-x-nfl/Abercrombie-Fitch-x-NFL-Feat.jpg',
    imageAlt: 'Abercrombie & Fitch and NFL collaboration campaign banner',
    previewGallery: [
      {
        src: '/martech/af-x-nfl/CD_EMAIL.png',
        caption: 'CeeDee Lamb Email Build',
        alt: 'Responsive HTML email built for the CeeDee Lamb Abercrombie x NFL campaign',
      },
      {
        src: '/martech/af-x-nfl/CD_LAMB_EVENT_PUSH.png',
        caption: 'Geo-Targeted Event Push',
        alt: 'Mobile push notification for the CeeDee Lamb Fort Worth store event',
      },
      {
        src: '/martech/af-x-nfl/Superbowl Push.jpg',
        caption: 'Super Bowl Campaign Push',
        alt: 'Mobile push notification creative for the Super Bowl collaboration campaign',
      },
    ],
    caseStudyUrl: '/martech/af-x-nfl',
    stack: ['HTML/CSS', 'Cordial', 'Zip Segmentation', 'Push Notifications', 'Cross-Client QA'],
  },
  {
    id: 'orchestration',
    title: 'First-Time Buyer Journey',
    subtitle: 'Multi-Brand Lifecycle Orchestration',
    hook: 'Automated email and push journey in Cordial with T1–T4 A/B variants and real-time purchase suppression.',
    summary:
      'I worked with martech, analytics, design, and Cordial engineers to launch an automated first-time buyer journey across Abercrombie Adults and Hollister with dynamic promo codes and API-driven purchase suppression.',
    walkthrough: [
      'Built immediate welcome emails with dynamic promo codes, timed follow-ups, and triggered mobile push branches across two brands.',
      'Structured T1 to T4 control and variant paths so marketing teams could test offer timing and copy cleanly.',
      'Tested API endpoints and suppression rules in Cordial sandboxes so messages stop immediately after a repeat purchase.',
    ],
    category: 'campaigns',
    categoryLabel: 'Lifecycle Systems',
    year: '2025',
    client: 'Abercrombie & Fitch / Hollister (Employer)',
    work: 'Lifecycle automation & API suppression',
    role: 'Marketing Email Developer',
    impact: 'Live multi-brand automated journey',
    image: '/martech/orchestration/AF_V2.webp',
    imageAlt: 'Multi-brand first-time buyer lifecycle orchestration workflow in Cordial',
    caseStudyUrl: '/martech/orchestration',
    stack: ['Cordial', 'API Suppression', 'A/B Testing', 'Email & Push', 'Lifecycle Automation'],
  },
  {
    id: 'pintech-collective',
    title: 'Pintech Collective',
    subtitle: 'Robotic Automation B2B Site',
    hook: 'Direct client marketing and lead-generation site for an industrial robotics company, documented in Storybook.',
    summary:
      'I built a responsive Next.js and TypeScript marketing site for Pintech Collective, working through weekly client check-ins and documenting component usage and data flow in Storybook.',
    walkthrough: [
      'Ran weekly client meetings to gather requirements, review progress, and align on copy and layout updates.',
      'Built a responsive Next.js and TypeScript site with Framer Motion transitions and AWS S3 media hosting.',
      'Authored Storybook documentation covering component usage, copy rationale, and section data flow.',
    ],
    category: 'web-product',
    categoryLabel: 'B2B Web',
    year: '2025',
    client: 'Pintech Collective · Direct Client',
    work: 'Marketing site, lead capture & Storybook docs',
    role: 'Freelance Developer',
    impact: 'Live B2B lead generation site',
    image: '/projects/pintech.jpg',
    imageAlt: 'Pintech Collective industrial robotic automation marketing website preview',
    liveUrl: 'https://www.pintechcollective.com/',
    stack: ['Next.js', 'TypeScript', 'TailwindCSS', 'Storybook', 'Framer Motion', 'AWS S3'],
  },
  {
    id: 'dev-extension',
    title: 'Dev Team Quick Grabs',
    subtitle: 'Internal Engineering Chrome Extension',
    hook: 'One-click CMS snippets and QA shortcuts that cut repetitive campaign build errors and helped onboard developers.',
    summary:
      'I built a vanilla JavaScript Manifest V3 Chrome extension to give our campaign development team one-click access to pre-validated CMS scripting patterns, brand headers, localized CTAs, and workspace links.',
    walkthrough: [
      'Replaced bookmark hunting and manual copy-pasting from past emails with a lightweight browser toolbar popup.',
      'Added pre-validated CMS scripting snippets for personalization, market splits, and tracking tags to reduce syntax errors.',
      'Adopted across the development team as a standard workflow tool and onboarding aid for new hires.',
    ],
    category: 'tooling',
    categoryLabel: 'Developer Tooling',
    year: '2025',
    client: 'Internal Engineering Team (Employer)',
    work: 'Chrome Extension (Manifest V3)',
    role: 'Creator & Solo Developer',
    impact: 'Adopted team-wide for builds & onboarding',
    image: '/martech/extension/extensions-chrome.jpg',
    imageAlt: 'Dev Team Quick Grabs Chrome extension popup displaying CMS snippet shortcuts',
    caseStudyUrl: '/martech/extension',
    stack: ['JavaScript', 'Manifest V3', 'Chrome APIs', 'Clipboard API', 'Vite'],
  },
  {
    id: 'hco-ncaa',
    title: 'Hollister × NCAA',
    subtitle: 'Partnership & Campus Activations',
    hook: 'Segmented email and push campaigns for Hollister’s NCAA partnership, including a rapid-turn UT campus push.',
    summary:
      'I built responsive templates and audience filters in Cordial for Hollister’s NCAA partnership, pairing scheduled seasonal drops with ad hoc campus event sends.',
    walkthrough: [
      'Aligned email builds and mobile push triggers so partnership drops landed together across channels.',
      'Built eligibility and regional audience filters in Cordial to keep campus sends relevant.',
      'Executed an ad hoc University of Texas event push from list prep through QA and send on a tight timeline.',
    ],
    category: 'campaigns',
    categoryLabel: 'Partnership Campaigns',
    year: '2025',
    client: 'Hollister × NCAA (Employer Campaign)',
    work: 'Email, push & ad hoc segmentation',
    role: 'Marketing Email Developer',
    impact: 'Multi-campus partnership execution',
    image: '/martech/hco-ncaa/HOLL_NCAA-Banner.WEBP',
    imageAlt: 'Hollister and NCAA collegiate partnership campaign banner',
    previewGallery: [
      {
        src: '/martech/hco-ncaa/NCAA-EMAIL_GIF.gif',
        caption: 'Animated NCAA Email',
        alt: 'Animated preview of Hollister x NCAA partnership email',
      },
      {
        src: '/martech/hco-ncaa/NCAA_UT_ADHOC_EVENT.jpeg',
        caption: 'UT Ad Hoc Event Push',
        alt: 'Mobile push notification for the University of Texas campus activation',
      },
      {
        src: '/martech/hco-ncaa/NCAA_FLORIDA_BBALL_EVENT.jpeg',
        caption: 'Florida Basketball Push',
        alt: 'Mobile push notification for the Florida basketball campus event',
      },
    ],
    caseStudyUrl: '/martech/hco-ncaa',
    stack: ['HTML/CSS', 'Cordial', 'Audience Segmentation', 'Push', 'Email QA'],
  },
  {
    id: 'vida-bebidas',
    title: 'Vida Bebidas',
    subtitle: 'Full-Stack Event Booking Platform',
    hook: 'Direct client booking site with automated email confirmations and database-backed inquiry workflows.',
    summary:
      'I built a full-stack booking platform for a mobile bartending business, connecting a Next.js front end with Prisma, MongoDB, and automated NodeMailer email confirmations.',
    walkthrough: [
      'Structured the site around clear service options, event video, and client reviews to support inquiry conversion.',
      'Built an end-to-end booking workflow backed by Prisma, MongoDB, and automated NodeMailer confirmation emails.',
      'Designed event metadata capture to support PostHog and GA4 funnel and source attribution.',
    ],
    category: 'web-product',
    categoryLabel: 'Web & Booking',
    year: '2024',
    client: 'Vida Bebidas · Direct Client',
    work: 'Full-stack booking platform & automated email',
    role: 'Freelance Developer',
    impact: 'Automated lead capture & booking confirmations',
    image: '/projects/vida-bebidas.jpg',
    imageAlt: 'Vida Bebidas mobile bartending service booking website preview',
    liveUrl: 'https://vida-bebidas-project.vercel.app/',
    githubUrl: 'https://github.com/Oscarl214/VidaBebidasProject-',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'MongoDB', 'NodeMailer', 'Framer Motion'],
  },
];
