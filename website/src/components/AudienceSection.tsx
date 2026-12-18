'use client';

import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle } from '@phosphor-icons/react';
import { useState } from 'react';
import { AUDIENCE_DATA, FORM_URL, type AudienceTab } from '@/data/zevranta';

export function AudienceSection() {
  const [tab, setTab] = useState<AudienceTab>('contributors');
  const current = AUDIENCE_DATA[tab];

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-10">
        {/* Clean Pill Switcher */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[58ch]">
            <h2 className="text-balance break-words text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-slate-950">
              {current.headline}
            </h2>
            <p className="mt-3 text-[1rem] leading-relaxed text-slate-600">{current.description}</p>
          </div>

          <div
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
            role="tablist"
            aria-label="Audience view"
          >
            {(['contributors', 'partners'] as const).map((key) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(key)}
                  className={`relative min-h-[38px] cursor-pointer rounded-lg px-4 py-2 text-[0.86rem] font-semibold transition-colors ${
                    active ? 'text-slate-950' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="audience-pill"
                      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs"
                    />
                  ) : null}
                  <span className="relative z-10">
                    {key === 'contributors' ? 'For Contributors' : 'For AI Partners'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 160, damping: 22 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {current.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_30px_-14px_rgba(37,99,235,0.16)]"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle
                    size={20}
                    weight="fill"
                    className="shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <h3 className="text-[1.04rem] font-semibold text-slate-950">{item.title}</h3>
                </div>
                <p className="mt-2.5 pl-7 text-[0.92rem] leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-[0.92rem] font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98]"
          >
            <span>{current.ctaLabel}</span>
            <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}
