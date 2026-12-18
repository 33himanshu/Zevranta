'use client';

import { useState } from 'react';
import {
  PRACTICE_AREAS,
  PRACTICE_FILTERS,
  type PracticeCategory,
} from '@/data/zevranta';

export function PracticeList() {
  const [filter, setFilter] = useState<PracticeCategory>('all');

  const visibleAreas =
    filter === 'all'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((item) => item.category === filter);

  return (
    <section className="py-20 sm:py-24" id="work">
      <div className="mx-auto grid w-[min(1140px,calc(100%-2.5rem))] grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[0.82rem] font-semibold tracking-wide text-[#1D4ED8] uppercase">
            What we do
          </p>
          <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#141518]">
            Seven core areas of AI data &amp; evaluation work.
          </h2>
          <p className="mt-4 max-w-[42ch] text-[0.98rem] leading-relaxed text-[#575B62]">
            We coordinate trained human contributors across language, vision, audio, and code
            projects where automated checks aren&apos;t reliable on their own.
          </p>

          <div
            className="mt-7 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter Practice Areas"
          >
            {PRACTICE_FILTERS.map((chip) => {
              const isActive = filter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setFilter(chip.key)}
                  className={`cursor-pointer rounded-md border px-3 py-1.5 text-[0.84rem] font-medium transition-colors ${
                    isActive
                      ? 'border-[#141518] bg-[#141518] text-white'
                      : 'border-[#DCD8CF] bg-white text-[#575B62] hover:border-[#141518] hover:text-[#141518]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
          {visibleAreas.map((area) => (
            <article key={area.num} className="grid grid-cols-[44px_1fr] gap-4 py-6 sm:py-7">
              <span className="pt-0.5 font-mono text-[0.82rem] font-medium text-[#7A7E85]">
                {area.num}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[1.08rem] font-semibold tracking-[-0.01em] text-[#141518]">
                    {area.title}
                  </h3>
                  <span className="text-[0.78rem] font-medium text-[#6A6E75]">{area.group}</span>
                </div>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-[#575B62]">
                  {area.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
