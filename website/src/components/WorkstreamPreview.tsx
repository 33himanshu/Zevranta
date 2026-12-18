'use client';

import { useState } from 'react';
import { WORKSTREAM_SPECS, type WorkstreamKey } from '@/data/zevranta';

export function WorkstreamPreview() {
  const [activeKey, setActiveKey] = useState<WorkstreamKey>('llm');
  const active = WORKSTREAM_SPECS.find((item) => item.key === activeKey) ?? WORKSTREAM_SPECS[0];

  return (
    <aside
      className="rounded-xl border border-[#DFDBD2] bg-white shadow-[0_1px_3px_rgba(20,21,24,0.04)]"
      aria-label="Project Workstreams Overview"
    >
      <div
        className="grid grid-cols-2 border-b border-[#E5E2DC] sm:grid-cols-4"
        role="tablist"
        aria-label="Workstreams"
      >
        {WORKSTREAM_SPECS.map((spec) => {
          const isActive = spec.key === activeKey;
          return (
            <button
              key={spec.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveKey(spec.key)}
              className={`cursor-pointer border-b-2 px-3 py-3 text-[0.82rem] font-semibold transition-colors ${
                isActive
                  ? 'border-[#141518] bg-[#FAF9F6] text-[#141518]'
                  : 'border-transparent bg-white text-[#6A6E75] hover:text-[#141518]'
              }`}
            >
              {spec.label}
            </button>
          );
        })}
      </div>

      <div className="p-6">
        <h2 className="text-[1.12rem] font-semibold tracking-[-0.015em] text-[#141518]">
          {active.heading}
        </h2>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-[#575B62]">{active.summary}</p>

        <dl className="mt-5 divide-y divide-[#ECE9E2] border-t border-[#ECE9E2]">
          {active.rows.map((row) => (
            <div
              key={row.item}
              className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4"
            >
              <dt className="text-[0.88rem] font-semibold text-[#141518] whitespace-nowrap">
                {row.item}
              </dt>
              <dd className="text-[0.85rem] text-[#575B62] sm:text-right">{row.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="border-t border-[#E5E2DC] bg-[#F7F5F0] px-6 py-3.5 text-[0.8rem] text-[#575B62]">
        Project access depends on platform screening, identity verification, and qualification tests.
      </div>
    </aside>
  );
}
