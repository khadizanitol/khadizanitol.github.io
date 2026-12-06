export type ProjectCategory =
  | 'All'
  | 'QuickBooks & Xero'
  | 'Reconciliation & Cleanup'
  | 'Financial Reporting';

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
  visualVariant: 'cleanup' | 'monthly-close' | 'ap-ar' | 'migration' | 'reporting';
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

export interface SoftwareItem {
  name: string;
  focus: string;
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
  facebookUrl: string;
  metrics: MetricItem[];
  softwareStack: SoftwareItem[];
  services: ServiceItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
}

export const DEFAULT_PROFILE: PortfolioProfile = {
  name: 'Khadiza Nitol',
  kicker: 'Certified Cloud Bookkeeper & Accounting Specialist · QuickBooks · Xero · Wave',
  headline: 'Audit-ready books & crystal-clear',
  headlineItalic: 'financial clarity.',
  bio: 'Detail-oriented Accounting & Bookkeeping Specialist helping global businesses stay compliant, organized, and decision-ready. Experienced in QuickBooks Online, Xero, Wave, Sage, Tally, and Excel—managing general ledger accounting, bank reconciliations, AP/AR, month-end close, and accurate P&L & Balance Sheet reporting.',
  location: 'Global Remote · US, UK, CA, AU & EU Timezones',
  email: 'khadizanitol@gmail.com',
  domain: 'khadizanitol.github.io',
  portraitUrl: '/assets/aistudio/Nitol_Pic_54262d55.jpeg',
  linkedinUrl: 'https://www.linkedin.com/in/khadiza-nitol-56a55b159/',
  upworkUrl: 'https://www.upwork.com/freelancers/khadizanitol',
  fiverrUrl: 'https://www.fiverr.com/sellers/khadiza_nitol',
  facebookUrl: 'https://www.facebook.com/nitolmijan/',
  metrics: [
    { value: '100%', label: 'Bank & Ledger Reconciliation Accuracy' },
    { value: '9+ Platforms', label: 'QuickBooks Online & Desktop, Xero, MYOB, Wave & Excel' },
    { value: '120+', label: 'Cleanups, Monthly Closes & Tax Books' },
    { value: '24 hrs', label: 'Fast Response & Dedicated Reporting' },
  ],
  softwareStack: [
    { name: 'QuickBooks Online', focus: 'Setup, Cleanup & Monthly Close' },
    { name: 'QuickBooks Desktop', focus: 'Enterprise Ledger, Job Costing & Migration' },
    { name: 'Xero', focus: 'Cloud Ledger & Multi-Currency' },
    { name: 'MYOB', focus: 'Accounting, BAS & Payroll Reporting' },
    { name: 'EasyBusinessApp', focus: 'Invoicing, Expense & Cloud Bookkeeping' },
    { name: 'Wave & FreshBooks', focus: 'Small Business Bookkeeping' },
    { name: 'Sage & Tally', focus: 'Enterprise Ledger & Inventory' },
    { name: 'Microsoft Excel', focus: 'Financial Modeling & Schedules' },
    { name: 'Stripe · Shopify · PayPal', focus: 'Clearing & Fee Reconciliation' },
  ],
  services: [
    {
      index: '01.',
      title: 'Full-Cycle Monthly Bookkeeping',
      description:
        'Accurate day-to-day transaction categorization, general ledger maintenance, expense tracking, and reliable month-end closing procedures so your books stay audit-ready year-round.',
      deliverables: 'General Ledger · Chart of Accounts · Month-End Close',
    },
    {
      index: '02.',
      title: 'Catch-Up & Clean-Up Bookkeeping',
      description:
        'Untangling months or years of uncategorized transactions, duplicate entries, and un-reconciled clearing accounts to bring historical books into 100% balance before deadlines.',
      deliverables: 'Historical Cleanup · Variance Resolution · CPA Handoff',
    },
    {
      index: '03.',
      title: 'Bank, Credit Card & Payment Reconciliation',
      description:
        'Line-by-line verification of checking accounts, corporate cards, Stripe, PayPal, and Shopify payouts against bank statements to eliminate discrepancies and missing entries.',
      deliverables: 'Bank Feeds · Clearing Accounts · Zero-Variance Statements',
    },
    {
      index: '04.',
      title: 'Process Invoices, Bills & AR/AP Control',
      description:
        'End-to-end processing of customer invoices and vendor bills, structured AR Receivable Summary reporting, and proactive Due Invoice List tracking so cash flow stays predictable.',
      deliverables: 'Process Invoices · Process Bills · AR Receivable Summary · Due Invoice List',
    },
    {
      index: '05.',
      title: 'Manage Payroll & Employee Schedules',
      description:
        'Accurate pay-run preparation, timesheet and allowance mapping, payroll tax withholdings, and clean payroll journal reconciliations across QuickBooks, Xero, and MYOB.',
      deliverables: 'Manage Payroll · Payroll Journals · Withholding & Benefits Reconciliation',
    },
    {
      index: '06.',
      title: 'Taxation & Compliance Workpapers',
      description:
        'Structured sales tax, VAT, GST, and BAS tracking alongside organized deduction schedules and clean trial balances prepared for smooth accountant and tax-agent filing.',
      deliverables: 'Taxation · GST / VAT / Sales Tax · Tax-Ready Schedules',
    },
    {
      index: '07.',
      title: 'Financial Statements & Management Reporting',
      description:
        'Executive-ready Profit & Loss (Income Statement), Balance Sheet, and Cash Flow Statements paired with concise variance notes for founders, lenders, and CPAs.',
      deliverables: 'Profit & Loss · Balance Sheet · Cash Flow Analysis',
    },
    {
      index: '08.',
      title: 'Cloud Migration & Excel Financial Models',
      description:
        'Seamless migration across QuickBooks Desktop, QuickBooks Online, Xero, MYOB, EasyBusinessApp, Tally, or Wave with verified opening trial balances and Excel schedules.',
      deliverables: 'QBO / Xero / MYOB Migration · Trial Balance Audit · Excel Schedules',
    },
  ],
  projects: [
    {
      id: 'qbo-ecommerce-cleanup',
      index: '01',
      title: '18-Month QuickBooks Online Cleanup & Reconciliation',
      category: 'Reconciliation & Cleanup',
      year: '2026',
      client: 'US E-Commerce & DTC Brand',
      outcome: '$42,800 Deductions Recovered',
      summary:
        'Rebuilt 18 months of neglected QuickBooks Online records, untangled Shopify and Stripe clearing discrepancies, and delivered CPA-ready year-end statements.',
      challenge:
        'Gross deposits were recorded as net revenue, leaving $180K+ in undeposited funds and duplicate merchant fee entries across four bank accounts.',
      solution:
        'Reconstructed the Chart of Accounts, reconciled 18 monthly statements line by line, separated merchant fees, and delivered clean Profit & Loss and Balance Sheet schedules.',
      deliverables: ['Chart of Accounts Restructure', '18-Month Bank Reconciliation', 'CPA Tax Package'],
      featured: true,
      visualVariant: 'cleanup',
    },
    {
      id: 'xero-agency-close',
      index: '02',
      title: 'Full-Cycle Xero Bookkeeping & 5-Day Month-End Close',
      category: 'QuickBooks & Xero',
      year: '2026',
      client: 'UK Digital Marketing Agency',
      outcome: 'Closed by 5th Business Day',
      summary:
        'Established a disciplined monthly Xero workflow covering multi-currency client billing, contractor payables, VAT tracking, and executive financial packs.',
      challenge:
        'Leadership waited up to 3 weeks after month-end to see real project margins and cash runway.',
      solution:
        'Configured automated bank rules, standardized accrual schedules, and instituted a repeatable 5-day close checklist with monthly variance briefs.',
      deliverables: ['Xero Ledger Management', 'Multi-Currency Reconciliation', 'Monthly P&L Pack'],
      visualVariant: 'monthly-close',
    },
    {
      id: 'ap-ar-control',
      index: '03',
      title: 'Accounts Payable / Receivable & Aging Control System',
      category: 'Financial Reporting',
      year: '2025',
      client: 'Canadian Wholesale & Logistics',
      outcome: '99.4% On-Time Collections',
      summary:
        'Streamlined weekly AP vendor runs and AR customer invoicing in QuickBooks Online alongside custom Excel aging dashboards.',
      challenge:
        'Unbilled freight surcharges and missed vendor early-payment windows strained working capital.',
      solution:
        'Implemented weekly AP/AR aging reviews, automated customer statement reminders, and matched every bill against purchase orders.',
      deliverables: ['AP/AR Aging Schedules', 'Vendor Statement Audits', 'Cashflow Forecast'],
      visualVariant: 'ap-ar',
    },
    {
      id: 'multi-platform-migration',
      index: '04',
      title: 'Tally & Excel to QuickBooks Online Cloud Migration',
      category: 'QuickBooks & Xero',
      year: '2025',
      client: 'UAE Trading & Distribution Co.',
      outcome: '$0.00 Trial Balance Variance',
      summary:
        'Migrated 3 years of historical ledger balances, customer lists, and vendor histories from desktop Tally and spreadsheets into QuickBooks Online.',
      challenge:
        'Remote leadership lacked real-time visibility into branch expenses and opening inventory valuations.',
      solution:
        'Audited closing trial balances, mapped historical accounts cleanly into QBO, verified comparative P&L totals, and trained internal staff.',
      deliverables: ['Historical Data Migration', 'Trial Balance Verification', 'Opening Balances'],
      featured: true,
      visualVariant: 'migration',
    },
    {
      id: 'executive-financial-pack',
      index: '05',
      title: 'Executive P&L, Balance Sheet & Cash Flow Suite',
      category: 'Financial Reporting',
      year: '2025',
      client: 'US B2B SaaS & Consulting Group',
      outcome: '100% Lender & CPA Ready',
      summary:
        'Prepared GAAP-aligned monthly financial statements, deferred revenue schedules, and department-level budget vs. actual reporting in Excel and Wave/QBO.',
      challenge:
        'Founders needed investor-grade financial statements ahead of a credit-line renewal and annual tax filing.',
      solution:
        'Built linked three-statement financial packs with clear variance commentary and supporting workpapers for immediate CPA review.',
      deliverables: ['3-Statement Reporting', 'Budget vs. Actuals', 'Audit Workpapers'],
      visualVariant: 'reporting',
    },
  ],
  testimonials: [
    {
      quote:
        'Khadiza cleaned up over a year of messy QuickBooks Online entries and reconciled every Stripe payout down to the penny. Our CPA said it was the cleanest handoff we have ever submitted.',
      author: 'Marcus Vance',
      role: 'Founder',
      company: 'Alder & Co. Commerce',
      platform: 'Upwork',
      outcome: '18 months reconciled with $42,800 in missed deductions documented.',
    },
    {
      quote:
        'Remarkably thorough and dependable. She manages our monthly Xero close, AP/AR aging, and Profit & Loss statements before the 5th of every month without needing reminders.',
      author: 'Hannah Sterling',
      role: 'Managing Director',
      company: 'Northbridge Creative',
      platform: 'Fiverr',
      outcome: 'Cut month-end close time from 19 days down to 5 business days.',
    },
    {
      quote:
        'If you want an accounting specialist who treats your ledger like her own business, hire Khadiza. Her Excel schedules and reconciliation workpapers saved us hours of audit prep.',
      author: 'Faisal Al-Harbi',
      role: 'Operations Controller',
      company: 'Crescent Trade Partners',
      platform: 'LinkedIn',
      outcome: 'Zero trial-balance variance across a 3-year cloud migration.',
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
    id: 'full-cycle-bookkeeper',
    label: 'Full-Cycle Bookkeeper (Default)',
    kicker: 'Certified Cloud Bookkeeper & Accounting Specialist · QuickBooks · Xero · Wave',
    headline: 'Audit-ready books & crystal-clear',
    headlineItalic: 'financial clarity.',
    bio: 'Detail-oriented Accounting & Bookkeeping Specialist helping global businesses stay compliant, organized, and decision-ready. Experienced in QuickBooks Online, Xero, Wave, Sage, Tally, and Excel—managing general ledger accounting, bank reconciliations, AP/AR, month-end close, and accurate P&L & Balance Sheet reporting.',
  },
  {
    id: 'qbo-xero-cleanup',
    label: 'QuickBooks & Xero Cleanup Specialist',
    kicker: 'QuickBooks Online & Xero Specialist · Catch-Up, Reconciliation & Tax-Ready Books',
    headline: 'Turning messy ledgers into',
    headlineItalic: 'CPA-ready precision.',
    bio: 'Specializing in historical catch-up bookkeeping, multi-account bank & Stripe/Shopify reconciliations, Chart of Accounts restructuring, and spotless Balance Sheets ready for tax filing and audits.',
  },
  {
    id: 'virtual-controller',
    label: 'Accounting & Financial Reporting Lead',
    kicker: 'Accounting Specialist & Financial Reporting · AP/AR · P&L · Cash Flow',
    headline: 'Dependable financial reporting for',
    headlineItalic: 'growing teams.',
    bio: 'Supporting founders and finance teams with structured month-end closes, accounts payable & receivable management, three-statement financial reporting, and Excel cash-flow modeling.',
  },
];
