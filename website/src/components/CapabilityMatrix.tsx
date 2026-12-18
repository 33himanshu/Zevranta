'use client';

import { useState } from 'react';
import { DOMAIN_TABS, type DomainKey } from '@/data/zevranta';

export function CapabilityMatrix() {
  const [activeKey, setActiveKey] = useState<DomainKey>('rlhf');
  const activeDomain = DOMAIN_TABS.find((tab) => tab.key === activeKey) ?? DOMAIN_TABS[0];

  return (
    <aside
      className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_12px_30px_-12px_rgba(11,17,32,0.12)]"
      aria-label="Active Service Matrix"
    >
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-5 py-4">
        <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-blue-700">
          ZVT // CAPABILITY MATRIX
        </span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-emerald-800">
          ACTIVE
        </span>
      </div>

      <div
        className="grid grid-cols-2 border-b border-slate-200 sm:grid-cols-4"
        role="tablist"
        aria-label="Service Domains"
      >
        {DOMAIN_TABS.map((tab) => {
          const isActive = tab.key === activeKey;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveKey(tab.key)}
              className={`cursor-pointer border-b-2 px-1.5 py-2.5 text-[0.8rem] font-semibold transition-colors ${
                isActive
                  ? 'border-blue-700 bg-blue-50 text-[#0b1120]'
                  : 'border-transparent bg-white text-slate-500 hover:text-[#0b1120]'
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <h3 className="mb-1.5 text-[1.08rem] font-bold text-[#0b1120]">{activeDomain.title}</h3>
        <p className="mb-4 text-[0.9rem] text-slate-600">{activeDomain.desc}</p>
        <ul className="grid gap-2">
          {activeDomain.tasks.map((task) => (
            <li
              key={task.name}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-[0.84rem] text-[#0b1120]"
            >
              <span>{task.name}</span>
              <span className="whitespace-nowrap rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[0.7rem] text-slate-600">
                {task.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 border-t border-slate-200 bg-slate-100">
        <div className="border-r border-slate-200 px-5 py-3.5">
          <span className="block font-mono text-[0.66rem] uppercase tracking-[0.08em] text-slate-500">
            DELIVERY MODEL
          </span>
          <strong className="text-[0.86rem] font-bold text-[#0b1120]">Managed Specialist Pods</strong>
        </div>
        <div className="px-5 py-3.5">
          <span className="block font-mono text-[0.66rem] uppercase tracking-[0.08em] text-slate-500">
            FOCUS
          </span>
          <strong className="text-[0.86rem] font-bold text-[#0b1120]">Alignment, Quality &amp; Scale</strong>
        </div>
      </div>
    </aside>
  );
}
