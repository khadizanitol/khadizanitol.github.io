import React from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  variant: ProjectItem['visualVariant'];
  title: string;
  featured?: boolean;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ variant, title, featured }) => {
  if (variant === 'fintech') {
    return (
      <div
        className="relative w-full h-full bg-zinc-950 text-zinc-100 p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
        aria-label={`${title} interface preview`}
      >
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
            <span>MERIDIAN</span>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-200">TREASURY LEDGER</span>
          </div>
          <span className="text-[11px] font-mono text-blue-400 tabular-nums">GBP · USD · EUR</span>
        </div>

        <div className="grid grid-cols-3 gap-3 my-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
            <div className="text-[11px] text-zinc-400">Net Liquidity</div>
            <div className="text-base sm:text-lg font-semibold text-white tabular-nums mt-1">$4,820,400</div>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
            <div className="text-[11px] text-zinc-400">Cleared Today</div>
            <div className="text-base sm:text-lg font-semibold text-blue-400 tabular-nums mt-1">+$312,950</div>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
            <div className="text-[11px] text-zinc-400">Pending Review</div>
            <div className="text-base sm:text-lg font-semibold text-zinc-200 tabular-nums mt-1">04 Batches</div>
          </div>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-lg p-3.5">
          <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-2">
            <span>30-Day Settlement Velocity</span>
            <span className="font-mono text-zinc-300 tabular-nums">+38% faster close</span>
          </div>
          <svg viewBox="0 0 360 72" className="w-full h-14 overflow-visible" role="img" aria-hidden="true">
            <path
              d="M0 58 C 45 54, 70 42, 110 44 C 150 46, 180 22, 225 26 C 270 30, 305 10, 360 8"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M0 58 C 45 54, 70 42, 110 44 C 150 46, 180 22, 225 26 C 270 30, 305 10, 360 8 L 360 72 L 0 72 Z"
              fill="url(#fintech-grad)"
              opacity="0.24"
            />
            <defs>
              <linearGradient id="fintech-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    );
  }

  if (variant === 'commerce') {
    return (
      <div
        className="relative w-full h-full bg-zinc-100 text-zinc-950 p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
        aria-label={`${title} storefront preview`}
      >
        <div className="flex items-center justify-between border-b border-zinc-300/80 pb-2.5 text-[11px] font-mono text-zinc-500">
          <span>VESPERA ATELIER</span>
          <span>LOOKBOOK 04</span>
        </div>

        <div className="grid grid-cols-12 gap-3 my-4 items-stretch flex-1">
          <div className="col-span-7 bg-zinc-900 text-white rounded-lg p-4 flex flex-col justify-between">
            <span className="text-[10px] font-mono text-zinc-400">AUTUMN CAPSULE</span>
            <div>
              <div className="font-serif text-xl italic leading-tight text-zinc-100">Tailored Wool Coat</div>
              <div className="text-xs text-zinc-400 mt-1 tabular-nums">$420 · In Stock</div>
            </div>
          </div>
          <div className="col-span-5 flex flex-col gap-2.5">
            <div className="flex-1 bg-white border border-zinc-200 rounded-lg p-3 flex flex-col justify-between">
              <div className="w-6 h-6 rounded bg-blue-700" />
              <div className="text-[11px] font-medium text-zinc-800">Quick Size Select</div>
            </div>
            <div className="bg-zinc-950 text-white rounded-lg px-3 py-2 text-[11px] font-medium text-center">
              Express Checkout
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-zinc-600 tabular-nums">
          <span>0.8s First Contentful Paint</span>
          <span className="font-semibold text-zinc-950">2.4x Conversion</span>
        </div>
      </div>
    );
  }

  if (variant === 'editorial') {
    return (
      <div
        className="relative w-full h-full bg-blue-950 text-white p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
        aria-label={`${title} editorial preview`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-blue-200/80 border-b border-blue-800/70 pb-2.5">
          <span>NORTHSTAR ADVISORY</span>
          <span>ANNUAL BRIEF</span>
        </div>

        <div className="my-4">
          <div className="font-serif text-2xl sm:text-3xl italic leading-snug text-white">
            Clarity in capital &amp; operating strategy.
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs text-blue-100/90">
            <div className="border border-blue-800/80 rounded-lg p-2.5">
              <div className="text-blue-300 font-mono text-[10px]">CASE 01</div>
              <div className="mt-1 font-medium">Series B Expansion</div>
            </div>
            <div className="border border-blue-800/80 rounded-lg p-2.5">
              <div className="text-blue-300 font-mono text-[10px]">CASE 02</div>
              <div className="mt-1 font-medium">M&amp;A Integration</div>
            </div>
          </div>
        </div>

        <div className="text-[11px] text-blue-200 font-mono tabular-nums">+64% Qualified Inbound Briefs</div>
      </div>
    );
  }

  if (variant === 'analytics') {
    return (
      <div
        className="relative w-full h-full bg-white text-zinc-950 p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none border-b border-zinc-200/70"
        aria-label={`${title} operations portal preview`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <div className="text-xs font-semibold text-zinc-900">Clearpath Dispatch Matrix</div>
          <div className="text-[11px] font-mono text-blue-700 tabular-nums">99.2% On-Time SLA</div>
        </div>

        <div className="my-3 space-y-2 text-xs">
          {[
            { route: 'DXB -> RUH · Corridor 04', status: 'Cleared', time: '04h 12m' },
            { route: 'AUH -> DOH · Freight 19', status: 'In Transit', time: '01h 45m' },
            { route: 'SHJ -> MCT · Express 08', status: 'Delivered', time: '00h 00m' },
          ].map((row) => (
            <div
              key={row.route}
              className="flex items-center justify-between bg-zinc-50 border border-zinc-200/80 rounded-lg px-3 py-2"
            >
              <span className="font-medium text-zinc-800 truncate pr-2">{row.route}</span>
              <div className="flex items-center gap-3 shrink-0 font-mono text-[11px] tabular-nums">
                <span className="text-zinc-500">{row.time}</span>
                <span className="text-blue-700 font-medium">{row.status}</span>
              </div>
            </div>
          ))}
        </div>

        {featured && (
          <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 tabular-nums">
            <span>4 legacy tools consolidated into 1 portal</span>
            <span className="font-medium text-zinc-900">-41% Dispatch Errors</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full bg-zinc-900 text-zinc-100 p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none"
      aria-label={`${title} brand identity preview`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 border-b border-zinc-800 pb-2.5">
        <span>SOLIS BOTANICALS</span>
        <span>PACKAGING &amp; WEB</span>
      </div>
      <div className="my-4 flex items-center justify-between gap-4">
        <div>
          <div className="font-serif text-2xl italic text-white">Pure Botanical Formulation</div>
          <p className="text-xs text-zinc-400 mt-1.5">Clean ingredient taxonomy &amp; launch storefront</p>
        </div>
        <div className="w-16 h-20 rounded-lg bg-zinc-100 text-zinc-950 p-2 flex flex-col justify-between shrink-0">
          <div className="text-[8px] font-mono tracking-tight">SOLIS</div>
          <div className="h-1.5 w-8 bg-blue-700 rounded-full" />
        </div>
      </div>
      <div className="text-[11px] text-zinc-300 font-mono tabular-nums">Launch Batch Sold Out · 9 Days</div>
    </div>
  );
};
