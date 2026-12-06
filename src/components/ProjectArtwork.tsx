import React from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  variant: ProjectItem['visualVariant'];
  title: string;
  featured?: boolean;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ variant, title, featured }) => {
  if (variant === 'cleanup') {
    return (
      <div
        className="relative w-full h-full bg-[#0B1324] text-slate-100 p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
        aria-label={`${title} reconciliation ledger preview`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span className="text-orange-400 font-semibold">QBO CLEANUP</span>
            <span aria-hidden="true">/</span>
            <span className="text-slate-200">18-MONTH RECONCILIATION</span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 tabular-nums">
            VARIANCE: $0.00
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 my-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-3">
            <div className="text-[11px] text-slate-400">Bank Feeds Cleared</div>
            <div className="text-base sm:text-lg font-semibold text-white tabular-nums mt-1">
              18 / 18 Mos
            </div>
          </div>
          <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-3">
            <div className="text-[11px] text-slate-400">Deductions Recovered</div>
            <div className="text-base sm:text-lg font-semibold text-orange-400 tabular-nums mt-1">
              $42,800
            </div>
          </div>
          <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-3">
            <div className="text-[11px] text-slate-400">Undeposited Funds</div>
            <div className="text-base sm:text-lg font-semibold text-emerald-400 tabular-nums mt-1">
              Cleared
            </div>
          </div>
        </div>

        <div className="bg-slate-900/75 border border-slate-800 rounded-lg p-3.5 space-y-2 text-xs font-mono">
          <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-1.5">
            <span>ACCOUNT</span>
            <span>STATEMENT vs LEDGER</span>
          </div>
          <div className="flex items-center justify-between text-slate-200 tabular-nums">
            <span>Chase Business Checking</span>
            <span className="text-emerald-400">$0.00 diff · Reconciled</span>
          </div>
          <div className="flex items-center justify-between text-slate-200 tabular-nums">
            <span>Stripe &amp; Shopify Clearing</span>
            <span className="text-emerald-400">$0.00 diff · Matched</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'monthly-close') {
    return (
      <div
        className="relative w-full h-full bg-orange-50/60 text-slate-900 p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
        aria-label={`${title} Xero monthly close preview`}
      >
        <div className="flex items-center justify-between border-b border-orange-200/80 pb-2.5 text-[11px] font-mono text-slate-600">
          <span>XERO CLOUD LEDGER</span>
          <span className="text-orange-600 font-semibold">DAY 5 CLOSE</span>
        </div>

        <div className="my-3 space-y-2 text-xs">
          {[
            { task: '01. Bank & Multi-Currency Feeds', status: 'Completed · Day 1' },
            { task: '02. AP Vendor Bills & VAT Audit', status: 'Completed · Day 3' },
            { task: '03. Accruals & Payroll Journal', status: 'Completed · Day 4' },
            { task: '04. Executive P&L & Balance Sheet', status: 'Delivered · Day 5' },
          ].map((item) => (
            <div
              key={item.task}
              className="flex items-center justify-between bg-white border border-orange-100 rounded-lg px-3 py-2 shadow-2xs"
            >
              <span className="font-medium text-slate-800 truncate pr-2">{item.task}</span>
              <span className="font-mono text-[11px] text-emerald-700 shrink-0 tabular-nums">
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-600 tabular-nums pt-1">
          <span>GBP · USD · EUR Consolidated</span>
          <span className="font-semibold text-slate-950">14 Days Saved / Mo</span>
        </div>
      </div>
    );
  }

  if (variant === 'ap-ar') {
    return (
      <div
        className="relative w-full h-full bg-[#131E36] text-white p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
        aria-label={`${title} AP AR aging preview`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 border-b border-slate-700/80 pb-2.5">
          <span>AP / AR AGING CONTROL</span>
          <span className="text-orange-400 font-semibold">99.4% COLLECTED</span>
        </div>

        <div className="my-4 space-y-2.5">
          {[
            { bucket: 'Current (0–30 Days)', amount: '$148,200', width: 'w-[86%]', color: 'bg-orange-500' },
            { bucket: '31–60 Days', amount: '$19,450', width: 'w-[28%]', color: 'bg-emerald-400' },
            { bucket: '61+ Days Overdue', amount: '$1,100', width: 'w-[6%]', color: 'bg-slate-400' },
          ].map((row) => (
            <div key={row.bucket} className="space-y-1">
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className="text-slate-200">{row.bucket}</span>
                <span className="font-mono font-medium text-white">{row.amount}</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full ${row.width} ${row.color} rounded-full`} />
              </div>
            </div>
          ))}
        </div>

        <div className="text-[11px] text-slate-300 font-mono tabular-nums">
          Zero late vendor fees · Weekly aging pack
        </div>
      </div>
    );
  }

  if (variant === 'migration') {
    return (
      <div
        className="relative w-full h-full bg-white text-slate-950 p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
        aria-label={`${title} cloud migration preview`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="text-xs font-semibold text-slate-900">
            Tally &amp; Excel → QuickBooks Online Trial Balance
          </div>
          <div className="text-[11px] font-mono text-emerald-700 font-semibold tabular-nums">
            $0.00 Variance
          </div>
        </div>

        <div className="my-3 overflow-hidden border border-slate-200 rounded-lg text-xs">
          <div className="grid grid-cols-12 bg-orange-50/70 border-b border-slate-200 px-3 py-2 font-mono text-[10px] text-slate-600">
            <span className="col-span-6">LEDGER GROUP</span>
            <span className="col-span-3 text-right">DEBIT</span>
            <span className="col-span-3 text-right">CREDIT</span>
          </div>
          {[
            { label: 'Cash & Bank Accounts', dr: '$284,500', cr: '—' },
            { label: 'Accounts Receivable & Inventory', dr: '$412,900', cr: '—' },
            { label: 'Accounts Payable & Accruals', dr: '—', cr: '$196,400' },
            { label: 'Retained Earnings & Net Income', dr: '—', cr: '$501,000' },
          ].map((line) => (
            <div
              key={line.label}
              className="grid grid-cols-12 px-3 py-2 border-b last:border-b-0 border-slate-100 tabular-nums"
            >
              <span className="col-span-6 text-slate-800 font-medium truncate pr-2">{line.label}</span>
              <span className="col-span-3 text-right font-mono text-slate-700">{line.dr}</span>
              <span className="col-span-3 text-right font-mono text-slate-700">{line.cr}</span>
            </div>
          ))}
        </div>

        {featured && (
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 tabular-nums">
            <span>36 months historical balances verified</span>
            <span className="font-semibold text-orange-600">Totals Balanced: $697,400</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full bg-[#0B1324] text-slate-100 p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
      aria-label={`${title} 3-statement financial report preview`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800 pb-2.5">
        <span>EXECUTIVE FINANCIAL PACK</span>
        <span className="text-orange-400 font-semibold">GAAP ALIGNED</span>
      </div>

      <div className="my-4 space-y-2.5">
        <div className="flex items-baseline justify-between">
          <span className="text-xs text-slate-400">Gross Margin Trend</span>
          <span className="text-lg font-bold text-white tabular-nums">68.4% (+4.2%)</span>
        </div>
        <svg viewBox="0 0 320 68" className="w-full h-14 overflow-visible" role="img" aria-hidden="true">
          <path
            d="M0 54 C 45 50, 75 40, 115 36 C 155 32, 195 22, 240 16 C 275 12, 295 8, 320 6"
            fill="none"
            stroke="#F97316"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M0 54 C 45 50, 75 40, 115 36 C 155 32, 195 22, 240 16 C 275 12, 295 8, 320 6 L 320 68 L 0 68 Z"
            fill="url(#rep-grad)"
            opacity="0.26"
          />
          <defs>
            <linearGradient id="rep-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#0B1324" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="text-[11px] text-slate-300 font-mono tabular-nums">
        P&amp;L · Balance Sheet · Cash Flow · Audit Workpapers
      </div>
    </div>
  );
};
