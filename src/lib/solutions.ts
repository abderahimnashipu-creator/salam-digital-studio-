export interface StudioSolution {
  slug: string;
  badge: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  deliveryDays: string;
  monthlyHosting: string;
  agencyCost: string;
  studioAdvantage: string;
  deliverables: string[];
  faqs: { q: string; a: string }[];
}

export const STUDIO_SOLUTIONS: StudioSolution[] = [
  {
    slug: 'affordable-custom-website-developer',
    badge: 'FIXED-PRICE CUSTOM BUILDS • US & UK',
    title: 'Custom Website & Web App Developer — Fixed Price, $0/Mo Hosting',
    metaTitle: 'Affordable Custom Website Developer US & UK | Fixed Price & $0/Mo Hosting',
    metaDescription:
      'Hire a senior Next.js developer for custom websites, booking systems, stores, and client portals. See a live working preview in 48 hours before paying a cent.',
    heroSubtitle:
      'Need a custom website, booking portal, or online store without paying $10,000+ to a local agency? We build a working live preview on a real link within 48 hours—you only pay once you see it running.',
    deliveryDays: '3–7 Days',
    monthlyHosting: '$0 / month',
    agencyCost: '$8,000 – $22,000 + $250/mo',
    studioAdvantage: 'Clear fixed quote • Live preview before paying',
    deliverables: [
      'Custom Next.js and TypeScript site built around how your business actually operates',
      'Simple phone-friendly admin panel so you can edit text, photos, and prices yourself',
      'Direct WhatsApp, email, and database lead routing so no inquiry slips through',
      '99/100 Google PageSpeed score with clean SEO tags and sitemap ready on day one',
      'Full GitHub code, domain, and cloud account ownership handed over at launch',
    ],
    faqs: [
      {
        q: 'Can you build any kind of website or custom web tool?',
        a: 'Yes. Whether you need a high-converting company site, a multi-step booking portal, an online store, or a custom client dashboard, we build it from scratch to fit your workflow.',
      },
      {
        q: 'How does the $0 upfront preview work?',
        a: 'Send us your rough brief. Within 48 hours, we put a working version on a live staging URL. You only pay the 50% deposit once you click through it and approve the build.',
      },
    ],
  },
  {
    slug: 'startup-mvp-saas-development',
    badge: 'STARTUP MVP & SAAS • US & UK',
    title: 'Fixed-Price Startup MVP & SaaS Web App Developer',
    metaTitle: 'Affordable Startup MVP Developer US & UK | Fixed-Price Next.js & Supabase',
    metaDescription:
      'Ship your SaaS MVP with user login, database, payments, and dashboards in 5–10 days. Fixed pricing and 100% founder code ownership.',
    heroSubtitle:
      'Stop burning three months and $30,000 before talking to your first customer. We ship working SaaS products with user accounts, databases, dashboards, and payments in 5 to 10 days.',
    deliveryDays: '5–10 Days',
    monthlyHosting: '$0 / month to launch',
    agencyCost: '$18,000 – $50,000 (10–16 weeks)',
    studioAdvantage: 'Live in 5–10 days • 100% founder code ownership',
    deliverables: [
      'User sign-up, login, team permissions, and protected customer dashboards',
      'PostgreSQL database with row-level security and instant data updates',
      'Stripe or custom subscription billing and automated email alerts',
      'Interactive calculators, data tables, file uploads, and clean product UI',
      'Clean GitHub repository and cloud accounts transferred 100% to your company',
    ],
    faqs: [
      {
        q: 'Do we own 100% of the code and IP?',
        a: 'Yes. Every line of code, your database, and your cloud accounts transfer directly to you on launch day with zero lock-in.',
      },
      {
        q: 'Will this setup hold up once we start getting real users?',
        a: 'Yes. It runs on Next.js and PostgreSQL—the same stack used by fast-growing SaaS teams—so you can scale to thousands of users without rebuilding.',
      },
    ],
  },
  {
    slug: 'zero-monthly-fee-wordpress-migration',
    badge: 'WORDPRESS TO NEXT.JS MIGRATION • US & UK',
    title: 'Move Off Slow WordPress to $0/Month Edge Hosting',
    metaTitle: 'WordPress to Next.js Migration | $0/Mo Hosting & 99/100 Speed',
    metaDescription:
      'Tired of $150–$350/mo WordPress hosting bills and broken plugins? Move your site to fast Next.js edge hosting at $0/month.',
    heroSubtitle:
      'Stop paying $2,000+ a year for slow servers, broken plugins, and routine maintenance retainers. We rebuild your site on modern edge cloud hosting that loads in under a second and costs $0/month to run.',
    deliveryDays: '3–5 Days',
    monthlyHosting: '$0 / month (Save $2,000+/yr)',
    agencyCost: '$150 – $350 / month ongoing',
    studioAdvantage: '99/100 mobile speed • Zero plugins to update',
    deliverables: [
      'Full rebuild of your existing pages, copy, images, and SEO metadata in Next.js',
      'Exact URL and 301 redirect mapping so you keep your current Google rankings',
      'Lightweight admin dashboard to update pages and posts without clunky WordPress menus',
      'Global CDN delivery loading in under 50ms across the US, UK, and Europe',
      'Free SSL certificate, DDoS protection, and automated backups included',
    ],
    faqs: [
      {
        q: 'Will moving off WordPress drop our Google rankings?',
        a: 'No. We keep your URLs, page titles, and meta tags intact while boosting your mobile speed score to 99/100, which helps rankings.',
      },
      {
        q: 'How will we edit text or publish posts afterward?',
        a: 'You get a clean, password-protected admin page built just for your content—no plugin updates or broken themes to worry about.',
      },
    ],
  },
  {
    slug: 'white-label-nextjs-agency-partner',
    badge: 'WHITE-LABEL DEV PARTNER • US & UK AGENCIES',
    title: 'White-Label Next.js Development Partner for Design & Marketing Agencies',
    metaTitle: 'White-Label Next.js Development Partner US & UK | 3–7 Day Delivery',
    metaDescription:
      'Reliable white-label Next.js and Supabase engineering for US and UK agencies. Fixed wholesale pricing and 3–7 day turnaround.',
    heroSubtitle:
      'Send us your Figma files or client briefs and get production-ready Next.js websites and web apps delivered under your agency name in 3 to 7 days—so you keep healthy margins without hiring full-time developers.',
    deliveryDays: '3–7 Days',
    monthlyHosting: '$0 / month per client',
    agencyCost: '$7,500+/mo per full-time dev',
    studioAdvantage: '100% white-label • Zero studio branding',
    deliverables: [
      'Clean, pixel-accurate Next.js and Tailwind builds from your Figma or Framer designs',
      '100% unbranded delivery—no Salam Digital Studio name anywhere in code or footers',
      'Simple client CMS panels so your clients can manage their own updates after launch',
      'Multi-language and Arabic RTL support to help your agency win international accounts',
      'Direct deployment into your agency or client GitHub and cloud accounts',
    ],
    faqs: [
      {
        q: 'Will our client ever see Salam Digital Studio in the footer or code?',
        a: 'Never. Every white-label project is delivered 100% unbranded under your agency name.',
      },
      {
        q: 'How fast can you turn around a client staging link?',
        a: 'We share a live clickable staging link within 48 hours of receiving your Figma file or scope.',
      },
    ],
  },
  {
    slug: 'multilingual-global-websites',
    badge: 'MULTILINGUAL & RTL WEBSITES',
    title: 'Multilingual & Arabic RTL Websites Built for International Sales',
    metaTitle: 'Multilingual Next.js Website Developer | EN, ES, FR, AR RTL & More',
    metaDescription:
      'Sell across the US, UK, Europe, Latin America, and the Middle East with instant language switching, true Arabic RTL layouts, and built-in auto-translation.',
    heroSubtitle:
      'Write an update once in English and serve Spanish, French, Arabic (with full right-to-left layout flipping), or any other language automatically—without paying $99/month for translation plugins.',
    deliveryDays: '4–8 Days',
    monthlyHosting: '$0 / month global CDN',
    agencyCost: '$14,000+ + $99/mo plugins',
    studioAdvantage: 'Built-in auto-translation • True RTL flipping',
    deliverables: [
      'Instant language switcher for English, Spanish, French, Arabic RTL, or any locale you need',
      'Proper right-to-left (RTL) layout and typography mirroring for Arabic-speaking buyers',
      'Built-in auto-translation inside your admin dashboard whenever you publish new content',
      'Proper hreflang and sitemap tags so Google indexes each language version cleanly',
      'Fast global CDN delivery with $0/month recurring translation plugin fees',
    ],
    faqs: [
      {
        q: 'Do we have to translate every new article or product manually?',
        a: 'No. When you hit publish in English, your admin dashboard translates and saves the other languages automatically—and you can still tweak any wording anytime.',
      },
      {
        q: 'Which languages can you add?',
        a: 'Any language—including English, Spanish, French, German, Portuguese, and full right-to-left Arabic.',
      },
    ],
  },
];

export function getSolutionBySlug(slug: string): StudioSolution | undefined {
  return STUDIO_SOLUTIONS.find((s) => s.slug === slug);
}
