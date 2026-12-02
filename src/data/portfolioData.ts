export type ProjectCategory = 'All' | 'Web Development' | 'UI/UX Design' | 'Brand & Growth';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  outcome: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  featured?: boolean;
  visualVariant: 'fintech' | 'commerce' | 'editorial' | 'analytics' | 'brand';
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  platform: 'Upwork' | 'Fiverr' | 'LinkedIn';
  outcome: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface PortfolioProfile {
  name: string;
  kicker: string;
  headline: string;
  headlineItalic: string;
  bio: string;
  location: string;
  email: string;
  domain: string;
  portraitUrl: string;
  linkedinUrl: string;
  upworkUrl: string;
  fiverrUrl: string;
  metrics: MetricItem[];
  services: ServiceItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
}

export const DEFAULT_PROFILE: PortfolioProfile = {
  name: 'Khadiza Nitol',
  kicker: 'Digital Product Designer & Web Specialist · Available for Freelance',
  headline: 'Designing & building clear, high-converting',
  headlineItalic: 'web experiences.',
  bio: 'I partner with founders, growing teams, and agencies worldwide through Upwork, Fiverr, and direct engagements—turning complex product ideas into fast, trustworthy interfaces and measurable business outcomes.',
  location: 'Dhaka, Bangladesh · Working Worldwide',
  email: 'khadizanitol@gmail.com',
  domain: 'khadizanitol.github.io',
  portraitUrl: '/assets/aistudio/Nitol_Pic_54262d55.jpeg',
  linkedinUrl: 'https://www.linkedin.com/in/khadiza-nitol-56a55b159',
  upworkUrl: 'https://www.upwork.com/freelancers/khadizanitol',
  fiverrUrl: 'https://www.fiverr.com/sellers/khadiza_nitol',
  metrics: [
    { value: '5+ Years', label: 'Client Delivery & Product Craft' },
    { value: '120+', label: 'Projects Completed Globally' },
    { value: '99%', label: 'Client Satisfaction & Repeat Rate' },
    { value: '24 hrs', label: 'Typical Response Turnaround' },
  ],
  services: [
    {
      index: '01.',
      title: 'Custom Web Development',
      description:
        'Responsive, fast-loading websites and React applications engineered for clarity, accessibility, and clean GitHub Pages or cloud deployment.',
      deliverables: 'React / TypeScript · Tailwind CSS · Static & Full-Stack Builds',
    },
    {
      index: '02.',
      title: 'UI/UX & Product Systems',
      description:
        'Structured user flows, component libraries, and desktop-to-mobile prototypes that eliminate friction and elevate product credibility.',
      deliverables: 'Design Systems · Wireframes · Interactive Prototypes',
    },
    {
      index: '03.',
      title: 'Conversion Landing Pages',
      description:
        'Editorial storytelling paired with disciplined visual hierarchy designed to turn qualified visitors into booked calls and paying customers.',
      deliverables: 'SaaS Launches · Portfolio Architecture · Copy Hierarchy',
    },
    {
      index: '04.',
      title: 'Brand Identity & Digital Growth',
      description:
        'Cohesive visual direction, marketplace store optimization, and structured content assets that keep your brand memorable across every touchpoint.',
      deliverables: 'Visual Direction · Pitch Decks · Social & Store Assets',
    },
  ],
  projects: [
    {
      id: 'meridian-treasury',
      index: '01',
      title: 'Meridian Treasury — B2B Cashflow Workspace',
      category: 'UI/UX Design',
      year: '2026',
      client: 'Meridian Financial (UK)',
      outcome: '+38% Faster Onboarding Completion',
      summary:
        'Redesigned a multi-currency treasury dashboard and onboarding flow to simplify daily reconciliation for finance leads.',
      challenge:
        'Finance operators struggled with fragmented spreadsheets and dense legacy tables during multi-account approvals.',
      solution:
        'Introduced a unified ledger hierarchy with tabular financial figures, keyboard-friendly filters, and a streamlined three-step approval flow.',
      deliverables: ['Design System', 'Web Application UI', 'Interactive Prototype'],
      featured: true,
      visualVariant: 'fintech',
    },
    {
      id: 'kinetix-storefront',
      index: '02',
      title: 'Vespera Atelier — Minimalist Commerce Flagship',
      category: 'Web Development',
      year: '2026',
      client: 'Vespera Studio (Canada)',
      outcome: '2.4x Mobile Checkout Conversion',
      summary:
        'Built a custom editorial storefront with instant collection filtering, lookbook storytelling, and zero-jank product drawers.',
      challenge:
        'Heavy template themes slowed mobile page loads above 4.8 seconds and buried product specifications.',
      solution:
        'Engineered a lightweight front-end architecture with crisp typographic hierarchy, sticky quick-size selection, and sub-second transitions.',
      deliverables: ['Frontend Engineering', 'Responsive Storefront', 'Performance Audit'],
      visualVariant: 'commerce',
    },
    {
      id: 'monograph-press',
      index: '03',
      title: 'Northstar Advisory — Executive Firm Presence',
      category: 'Brand & Growth',
      year: '2025',
      client: 'Northstar Partners (USA)',
      outcome: '+64% Inbound Consultation Requests',
      summary:
        'Repositioned a boutique management consultancy with an authoritative editorial web identity and structured case-study library.',
      challenge:
        'Outdated site copy and generic stock templates failed to reflect the firm’s enterprise track record.',
      solution:
        'Created a restrained typography-led digital monograph pairing client outcome metrics directly with industry briefs.',
      deliverables: ['Brand Positioning', 'Web Architecture', 'Case Study Templates'],
      visualVariant: 'editorial',
    },
    {
      id: 'pulse-telemetry',
      index: '04',
      title: 'Clearpath Logistics — Fleet Operations Portal',
      category: 'Web Development',
      year: '2025',
      client: 'Clearpath Freight (UAE)',
      outcome: '41% Reduction in Dispatch Errors',
      summary:
        'Delivered a real-time dispatch overview and route status interface optimized for warehouse and operations managers.',
      challenge:
        'Dispatchers switched between four separate tools to verify shipment statuses and carrier handoffs.',
      solution:
        'Consolidated live route tables, exception alerts, and carrier directories into one scannable operator console.',
      deliverables: ['React Interface', 'Data Table Architecture', 'Responsive QA'],
      featured: true,
      visualVariant: 'analytics',
    },
    {
      id: 'solis-identity',
      index: '05',
      title: 'Solis Botanicals — Packaging & Digital Launch',
      category: 'Brand & Growth',
      year: '2025',
      client: 'Solis Care (Australia)',
      outcome: 'Sold Out Launch Batch in 9 Days',
      summary:
        'Directed digital launch assets, product storytelling pages, and clean typographic packaging guidelines for a skincare debut.',
      challenge:
        'Needed to stand out in a crowded wellness category without loud gradients or cluttered badges.',
      solution:
        'Established a calm, high-contrast packaging and web launch kit anchored by crisp ingredient transparency.',
      deliverables: ['Launch Landing Page', 'Visual Guidelines', 'Marketplace Assets'],
      visualVariant: 'brand',
    },
  ],
  testimonials: [
    {
      quote:
        'Khadiza transformed our rough product specs into a cohesive, executive-ready web interface ahead of schedule. Communication was crisp from day one.',
      author: 'Daniel Mercer',
      role: 'Head of Product',
      company: 'Meridian Financial',
      platform: 'Upwork',
      outcome: 'Onboarding completion increased by 38% within 6 weeks of launch.',
    },
    {
      quote:
        'Rare combination of visual taste and technical reliability. She caught edge cases on mobile before we even reviewed the staging link.',
      author: 'Claire Tremblay',
      role: 'Founder',
      company: 'Vespera Studio',
      platform: 'Fiverr',
      outcome: 'Reduced mobile bounce rate and lifted checkout conversion by 2.4x.',
    },
    {
      quote:
        'Working with Khadiza felt like having a senior design partner embedded in our team. Every deliverable arrived documented and ready to ship.',
      author: 'Tariq Al-Mansoor',
      role: 'Operations Director',
      company: 'Clearpath Freight',
      platform: 'LinkedIn',
      outcome: 'Unified four manual workflows into a single daily dispatch portal.',
    },
  ],
};

export interface SpecializationPreset {
  id: string;
  label: string;
  kicker: string;
  headline: string;
  headlineItalic: string;
  bio: string;
}

export const SPECIALIZATION_PRESETS: SpecializationPreset[] = [
  {
    id: 'product-web',
    label: 'Web & Product Design',
    kicker: 'Digital Product Designer & Web Specialist · Available for Freelance',
    headline: 'Designing & building clear, high-converting',
    headlineItalic: 'web experiences.',
    bio: 'I partner with founders, growing teams, and agencies worldwide through Upwork, Fiverr, and direct engagements—turning complex product ideas into fast, trustworthy interfaces and measurable business outcomes.',
  },
  {
    id: 'fullstack-dev',
    label: 'Frontend & Web Engineering',
    kicker: 'Frontend Engineer & React Specialist · Available for Freelance',
    headline: 'Engineering fast, resilient interfaces for',
    headlineItalic: 'modern teams.',
    bio: 'I build responsive web applications, landing systems, and accessible front-end architectures using React, TypeScript, and clean modern tooling—delivered reliably for clients on Upwork, Fiverr, and direct contracts.',
  },
  {
    id: 'growth-strategy',
    label: 'Digital Growth & Freelance Consulting',
    kicker: 'Digital Strategist & Brand Specialist · Available for Freelance',
    headline: 'Turning brand positioning into measurable',
    headlineItalic: 'digital growth.',
    bio: 'I help international businesses sharpen their online presence, conversion funnels, and digital campaigns with structured execution and clear reporting.',
  },
];
