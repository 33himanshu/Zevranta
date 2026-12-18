'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Code,
  ShieldCheck,
  SlidersHorizontal,
  Waveform,
} from '@phosphor-icons/react';
import { memo, useEffect, useState } from 'react';
import {
  ALL_DOMAINS,
  QUEUE_STAGES,
  WORK_TRACKS,
  type TrackKey,
} from '@/data/zevranta';

function TrackIcon({ trackKey }: { trackKey: TrackKey }) {
  switch (trackKey) {
    case 'eval':
      return <ShieldCheck size={17} weight="regular" aria-hidden="true" />;
    case 'annotation':
      return <SlidersHorizontal size={17} weight="regular" aria-hidden="true" />;
    case 'multimodal':
      return <Waveform size={17} weight="regular" aria-hidden="true" />;
    case 'engineering':
      return <Code size={17} weight="regular" aria-hidden="true" />;
  }
}

const QueuePulsePanel = memo(function QueuePulsePanel() {
  const [items, setItems] = useState([...QUEUE_STAGES]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setItems((prev) => {
        const next = [...prev];
        const first = next.shift();
        if (first) next.push(first);
        return next;
      });
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111114] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[0.74rem] tracking-wide text-zinc-400 uppercase">
            Quality cycle
          </span>
          <span className="font-mono text-[0.72rem] text-[#34A87A]">Continuous review</span>
        </div>

        <h3 className="mt-3 text-[1.15rem] font-semibold tracking-tight text-zinc-100">
          How each batch stays calibrated
        </h3>
        <p className="mt-1.5 text-[0.88rem] leading-relaxed text-zinc-400">
          Every project cycles through four checkpoints before final sign-off.
        </p>

        <ul className="mt-6 grid gap-2.5">
          {items.map((entry, idx) => (
            <motion.li
              key={entry.id}
              layout
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className={`rounded-xl border px-4 py-3 ${
                idx === 0
                  ? 'border-[#34A87A]/40 bg-[#34A87A]/[0.07]'
                  : 'border-white/[0.08] bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.88rem] font-medium text-zinc-100">{entry.stage}</span>
                {idx === 0 ? (
                  <span className="font-mono text-[0.7rem] text-[#34A87A]">Active step</span>
                ) : null}
              </div>
              <p className="mt-0.5 text-[0.8rem] text-zinc-400">{entry.note}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
});

export function WorkstreamShowcase() {
  const [selectedKey, setSelectedKey] = useState<TrackKey>('eval');
  const activeTrack = WORK_TRACKS.find((track) => track.key === selectedKey) ?? WORK_TRACKS[0];

  return (
    <div className="space-y-12">
      {/* Asymmetric Track Selector + Animated Specimen */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
        <div
          className="divide-y divide-white/10 border-y border-white/10"
          role="tablist"
          aria-label="Core Workstreams"
        >
          {WORK_TRACKS.map((track) => {
            const isSelected = track.key === selectedKey;
            return (
              <button
                key={track.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedKey(track.key)}
                className="group relative w-full cursor-pointer py-5 pr-4 pl-5 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34A87A]/70"
              >
                {isSelected ? (
                  <motion.span
                    layoutId="active-track-bar"
                    transition={{ type: 'spring', stiffness: 140, damping: 22 }}
                    className="absolute inset-y-4 left-0 w-0.5 bg-[#34A87A]"
                  />
                ) : null}

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[0.76rem] tabular-nums text-zinc-500">
                      {track.code}
                    </span>
                    <span
                      className={`text-[1rem] font-semibold tracking-tight transition-colors ${
                        isSelected ? 'text-zinc-50' : 'text-zinc-400 group-hover:text-zinc-200'
                      }`}
                    >
                      {track.title}
                    </span>
                  </div>
                  <span
                    className={`transition-colors ${
                      isSelected ? 'text-[#34A87A]' : 'text-zinc-600 group-hover:text-zinc-400'
                    }`}
                  >
                    {isSelected ? (
                      <ArrowRight size={16} weight="regular" aria-hidden="true" />
                    ) : (
                      <TrackIcon trackKey={track.key} />
                    )}
                  </span>
                </div>
                <p className="mt-1.5 pl-7 text-[0.88rem] leading-relaxed text-zinc-400">
                  {track.shortDesc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Liquid-Glass Specimen Window */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111114] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_60px_-24px_rgba(0,0,0,0.85)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-6 py-4">
            <span className="font-mono text-[0.76rem] text-zinc-400">
              {activeTrack.sampleLabel}
            </span>
            <span className="font-mono text-[0.74rem] text-[#34A87A]">{activeTrack.languages}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="p-6 sm:p-8"
            >
              <div className="rounded-xl border border-white/10 bg-[#09090B] p-5">
                <span className="block font-mono text-[0.72rem] tracking-wide text-zinc-500 uppercase">
                  Sample workflow task
                </span>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-zinc-100">
                  {activeTrack.samplePrompt}
                </p>
              </div>

              <dl className="mt-6 divide-y divide-white/10 border-t border-white/10">
                {activeTrack.checks.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <dt className="text-[0.86rem] font-medium text-zinc-400 whitespace-nowrap">
                      {item.label}
                    </dt>
                    <dd className="text-[0.9rem] font-medium text-zinc-100 sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Asymmetric 70/30 Bottom Row (Hairline 7-domain list + Perpetual Queue Widget) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-stretch">
        <div className="rounded-3xl border border-white/10 bg-[#111114]/70 p-7 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <p className="text-[0.84rem] font-medium text-zinc-400">
            Seven operational lines covered across partner projects
          </p>
          <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
            {ALL_DOMAINS.map((domain, idx) => (
              <motion.div
                key={domain.num}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: idx * 0.04,
                  type: 'spring',
                  stiffness: 110,
                  damping: 20,
                }}
                className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.76rem] tabular-nums text-zinc-500">
                    {domain.num}
                  </span>
                  <span className="text-[0.93rem] font-medium text-zinc-100">{domain.name}</span>
                </div>
                <span className="pl-7 text-[0.82rem] text-zinc-400 sm:pl-0 sm:text-right">
                  {domain.focus}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <QueuePulsePanel />
      </div>
    </div>
  );
}
