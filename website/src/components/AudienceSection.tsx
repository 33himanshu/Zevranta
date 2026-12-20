'use client';

import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from '@phosphor-icons/react';
import { useState } from 'react';
import { AUDIENCE_DATA, type AudienceTab } from '@/data/zevranta';

export function AudienceSection() {
  const [tab, setTab] = useState<AudienceTab>('contributors');
  const current = AUDIENCE_DATA[tab];

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-10">
        {/* Dark Segmented Switcher */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[58ch]">
            <h2 className="text-balance break-words text-[clamp(1.75rem,3.3vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white">
              {current.headline}
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-zinc-400">{current.description}</p>
          </div>

          <div
            className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-1"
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
                  className={`relative min-h-[36px] cursor-pointer rounded-md px-4 py-1.5 text-[0.84rem] font-medium transition-colors ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="audience-pill"
                      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                      className="absolute inset-0 rounded-md border border-violet-400/40 bg-violet-500/20"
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
                className="scale-panel rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-violet-400/35"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle
                    size={19}
                    weight="fill"
                    className="shrink-0 text-violet-400"
                    aria-hidden="true"
                  />
                  <h3 className="text-[1.02rem] font-semibold text-white">{item.title}</h3>
                </div>
                <p className="mt-2.5 pl-7 text-[0.9rem] leading-relaxed text-zinc-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div>
          {current.ctaExternal ? (
            <a
              href={current.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="scale-btn-primary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[0.9rem] font-medium text-white transition-all active:scale-[0.98]"
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </a>
          ) : (
            <a
              href={current.ctaHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.05] px-5 py-2.5 text-[0.9rem] font-medium text-white transition-all hover:border-violet-400/50 hover:bg-white/[0.09] active:scale-[0.98]"
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
