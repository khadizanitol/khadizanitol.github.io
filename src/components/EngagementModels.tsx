import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

interface EngagementTier {
  index: string;
  title: string;
  audience: string;
  investmentLabel: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  scopeValue: string;
  highlighted?: boolean;
}

const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    index: '01 · Essential Care',
    title: 'Monthly Bookkeeping Foundation',
    audience: 'Ideal for solopreneurs, consultants & lean service businesses',
    investmentLabel: 'Scoped by Monthly Transaction Volume',
    summary:
      'Consistent month-to-month ledger upkeep and bank reconciliation so your books remain accurate, organized, and ready for tax season.',
    deliverables: [
      'Monthly bank & credit card reconciliation',
      'Expense & revenue categorization',
      'Core Profit & Loss and Balance Sheet',
      'Year-end CPA-ready file handoff',
    ],
    ctaLabel: 'Request Custom Quote',
    scopeValue: 'Full-Cycle Monthly Bookkeeping',
  },
  {
    index: '02 · Growth Retainer',
    title: 'Full-Cycle Close & Financial Pack',
    audience: 'Ideal for growing e-commerce brands, agencies & multi-account teams',
    investmentLabel: 'Tailored Monthly Retainer · Proposal in 24 hrs',
    summary:
      'End-to-end accounting operations with weekly reconciliations, clearing account matching, AP/AR tracking, and a 5-day month-end close.',
    deliverables: [
      'Weekly bank, Stripe, Shopify & PayPal matching',
      'Accounts Payable & Receivable aging tracking',
      '5-day month-end close & accrual entries',
      'Executive 3-statement pack & variance notes',
    ],
    ctaLabel: 'Get Tailored Proposal',
    scopeValue: 'AP/AR & Financial Reporting',
    highlighted: true,
  },
  {
    index: '03 · Cleanup & Migration',
    title: 'Catch-Up, Audit Prep & Migration',
    audience: 'Ideal for backlogged books, software transitions & urgent filings',
    investmentLabel: 'Fixed-Scope Quote · After Free Ledger Review',
    summary:
      'A focused, milestone-based engagement to untangle historical discrepancies, rebuild your Chart of Accounts, or migrate platforms cleanly.',
    deliverables: [
      'Multi-month or multi-year historical reconciliation',
      'Chart of Accounts & undeposited funds cleanup',
      'QuickBooks Desktop / Tally / Wave cloud migration',
      '$0.00 trial balance variance verification',
    ],
    ctaLabel: 'Book Free Ledger Review',
    scopeValue: 'Catch-Up & Clean-Up Books',
  },
];

interface EngagementModelsProps {
  onSelectTier: (tierTitle: string, scopeValue: string) => void;
}

export const EngagementModels: React.FC<EngagementModelsProps> = ({ onSelectTier }) => {
  return (
    <section id="engagement" className="bg-slate-50 border-b border-slate-200 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono text-orange-600 font-semibold">
              Engagement &amp; Investment Approach
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1324] text-balance">
              Flexible engagement models tailored to the complexity of your books.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Every business has a different transaction volume and software setup. Quotes are customized transparently after a complimentary 15-minute diagnostic.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {ENGAGEMENT_TIERS.map((tier) => (
            <article
              key={tier.index}
              className={`rounded-2xl p-7 flex flex-col justify-between gap-7 border transition-colors ${
                tier.highlighted
                  ? 'bg-[#0B1324] text-white border-[#0B1324] shadow-lg shadow-slate-900/10'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-orange-400'
              }`}
            >
              <div className="space-y-4">
                <div
                  className={`text-xs font-mono font-semibold ${
                    tier.highlighted ? 'text-orange-400' : 'text-orange-600'
                  }`}
                >
                  {tier.index}
                </div>

                <div>
                  <h3
                    className={`text-xl sm:text-2xl font-bold tracking-tight ${
                      tier.highlighted ? 'text-white' : 'text-[#0B1324]'
                    }`}
                  >
                    {tier.title}
                  </h3>
                  <p
                    className={`text-xs mt-1.5 ${
                      tier.highlighted ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {tier.audience}
                  </p>
                </div>

                <div
                  className={`py-3 border-y text-xs font-mono font-medium ${
                    tier.highlighted
                      ? 'border-slate-800 text-emerald-400'
                      : 'border-slate-100 text-emerald-700'
                  }`}
                >
                  {tier.investmentLabel}
                </div>

                <p
                  className={`text-sm leading-relaxed ${
                    tier.highlighted ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {tier.summary}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {tier.deliverables.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-sm ${
                        tier.highlighted ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.highlighted ? 'text-orange-400' : 'text-orange-600'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectTier(tier.title, tier.scopeValue)}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  tier.highlighted
                    ? 'bg-orange-600 hover:bg-orange-500 text-white'
                    : 'bg-[#0B1324] hover:bg-orange-600 text-white'
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
