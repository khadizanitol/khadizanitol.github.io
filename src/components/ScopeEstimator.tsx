import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

interface ScopeEstimatorProps {
  onApplyScope: (summary: string, scopeName: string) => void;
}

const SOFTWARES = [
  'QuickBooks Online',
  'QuickBooks Desktop',
  'Xero',
  'MYOB',
  'EasyBusinessApp',
  'Wave / Sage / Tally',
];
const VOLUMES = ['Under 150 txns/mo', '150–500 txns/mo', '500+ txns/mo'];
const NEEDS = [
  'Monthly Bookkeeping',
  'Catch-Up / Clean-Up',
  'Invoices, Bills & AR/AP',
  'Payroll & Taxation',
];

export const ScopeEstimator: React.FC<ScopeEstimatorProps> = ({ onApplyScope }) => {
  const [software, setSoftware] = useState(SOFTWARES[0]);
  const [volume, setVolume] = useState(VOLUMES[1]);
  const [need, setNeed] = useState(NEEDS[0]);

  const recommendation = useMemo(() => {
    const isCatchUp = need === 'Catch-Up / Clean-Up';
    const isHighVol = volume === '500+ txns/mo';

    const cadence = isCatchUp
      ? 'Dedicated Sprint (5–10 Business Days)'
      : isHighVol
      ? 'Weekly Reconciliation + 5-Day Month-End Close'
      : 'Bi-Weekly Bookkeeping + Monthly Close';

    const deliverables = [
      `${software} Chart of Accounts & ledger review`,
      isCatchUp
        ? 'Historical bank, credit card & payout reconciliation'
        : 'Bank & credit card feed categorization & matching',
      need === 'Invoices, Bills & AR/AP'
        ? 'Process invoices & bills, AR Receivable Summary & Due Invoice List'
        : need === 'Payroll & Taxation'
        ? 'Manage payroll runs, GST/VAT/Sales Tax & compliance workpapers'
        : 'Monthly Profit & Loss, Balance Sheet & Cash Flow report',
      'CPA-ready supporting schedules & variance summary',
    ];

    return { cadence, deliverables };
  }, [software, volume, need]);

  const handleApply = () => {
    const msg = `Hi Khadiza, I am looking for ${need} support using ${software} (${volume}). Recommended cadence: ${recommendation.cadence}. Please share availability and next steps.`;
    onApplyScope(msg, need);
  };

  return (
    <div className="mt-12 bg-white border border-slate-900/15 rounded-2xl p-6 sm:p-8 text-slate-900 shadow-lg shadow-slate-900/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="text-xs font-mono font-semibold text-orange-600">
              Interactive Scope Planner
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0B1324] mt-1">
              Configure your bookkeeping workflow
            </h3>
            <p className="text-sm text-slate-600 mt-1.5">
              Select your accounting platform, volume, and current need to preview deliverables before reaching out.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="text-xs font-medium text-slate-700 mb-2">1. Accounting Software</div>
              <div className="flex flex-wrap gap-2">
                {SOFTWARES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSoftware(item)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                      software === item
                        ? 'bg-orange-600 text-white font-semibold shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-700 mb-2">2. Engagement Focus</div>
              <div className="flex flex-wrap gap-2">
                {NEEDS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setNeed(item)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                      need === item
                        ? 'bg-orange-600 text-white font-semibold shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-700 mb-2">3. Monthly Transaction Volume</div>
              <div className="flex flex-wrap gap-2">
                {VOLUMES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setVolume(item)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                      volume === item
                        ? 'bg-orange-600 text-white font-semibold shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#0B1324] text-slate-100 border border-slate-800 rounded-xl p-6 space-y-5">
          <div>
            <div className="text-xs font-mono text-slate-400">Recommended Cadence</div>
            <div className="text-base sm:text-lg font-semibold text-white mt-1">
              {recommendation.cadence}
            </div>
            <div className="text-xs font-mono text-orange-400 mt-1.5">
              Investment: Custom Quote Based on Ledger Volume
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 space-y-2.5">
            <div className="text-xs font-mono text-slate-400">Included Deliverables</div>
            {recommendation.deliverables.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <Check className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleApply}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>Request Quote for This Scope</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
