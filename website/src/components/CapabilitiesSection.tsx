'use client';

import { useState } from 'react';
import {
  CAPABILITIES,
  CAPABILITY_FILTERS,
  type CapabilityCategory,
} from '@/data/zevranta';

export function CapabilitiesSection() {
  const [filter, setFilter] = useState<CapabilityCategory>('all');

  const visibleCapabilities =
    filter === 'all'
      ? CAPABILITIES
      : CAPABILITIES.filter((item) => item.category === filter);

  const isFiltered = filter !== 'all';
  const gridColsClass =
    isFiltered && visibleCapabilities.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="py-[4.75rem]" id="capabilities">
      <div className="mx-auto w-[min(1160px,calc(100%-2.5rem))]">
        <div className="mb-9 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-blue-700">
              01 // WHAT WE DO
            </span>
            <h2 className="mt-2 max-w-[22ch] text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0b1120]">
              End-to-end human data &amp; evaluation capabilities.
            </h2>
          </div>
          <p className="max-w-[46ch] text-[0.98rem] text-slate-600">
            We help AI organizations close the gap between raw model outputs and production
            reliability across seven core operational lines.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter Capabilities">
          {CAPABILITY_FILTERS.map((chip) => {
            const isActive = filter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setFilter(chip.key)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[0.85rem] font-semibold transition-colors ${
                  isActive
                    ? 'border-[#0b1120] bg-[#0b1120] text-white'
                    : 'border-slate-300 bg-white text-slate-600 hover:border-[#0b1120] hover:text-[#0b1120]'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <div className={`grid gap-5 ${gridColsClass}`}>
          {visibleCapabilities.map((item) => (
            <article
              key={item.num}
              className={`rounded-[14px] border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-[0_12px_30px_-12px_rgba(11,17,32,0.12)] ${
                !isFiltered && item.wide ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="mb-3.5 flex items-center justify-between">
                <span className="font-mono text-[0.8rem] font-semibold text-slate-500">
                  {item.num}
                </span>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[0.72rem] text-blue-700">
                  {item.tag}
                </span>
              </div>
              <h3 className="mb-2 text-[1.08rem] font-bold leading-[1.3] text-[#0b1120]">
                {item.title}
              </h3>
              <p className="text-[0.92rem] text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
