'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/zevranta';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-white"
            >
              <span className="text-[0.98rem] font-medium text-zinc-100">{item.q}</span>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-[1.1rem] text-zinc-400"
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen ? (
              <p className="pb-5 pr-8 text-[0.92rem] leading-relaxed text-zinc-400">{item.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
