'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  Code,
  ShieldCheck,
  SlidersHorizontal,
  Waveform,
  XCircle,
} from '@phosphor-icons/react';
import { useState } from 'react';
import { CORE_CAPABILITIES, WORK_TRACKS, type TrackKey } from '@/data/zevranta';

function TrackIcon({ trackKey }: { trackKey: TrackKey }) {
  switch (trackKey) {
    case 'eval':
      return <ShieldCheck size={18} weight="regular" aria-hidden="true" />;
    case 'annotation':
      return <SlidersHorizontal size={18} weight="regular" aria-hidden="true" />;
    case 'multimodal':
      return <Waveform size={18} weight="regular" aria-hidden="true" />;
    case 'engineering':
      return <Code size={18} weight="regular" aria-hidden="true" />;
  }
}

export function WorkstreamExplorer() {
  const [selectedKey, setSelectedKey] = useState<TrackKey>('eval');
  const active = WORK_TRACKS.find((item) => item.key === selectedKey) ?? WORK_TRACKS[0];

  return (
    <div className="space-y-12">
      {/* Interactive Split Explorer */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div
          className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111114]"
          role="tablist"
          aria-label="Work tracks"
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
                className={`group relative w-full cursor-pointer p-5 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl ${
                  isSelected ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="track-pill-bar"
                    transition={{ type: 'spring', stiffness: 140, damping: 22 }}
                    className="absolute inset-y-4 left-0 w-0.5 bg-emerald-400"
                  />
                ) : null}

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className={isSelected ? 'text-emerald-400' : 'text-zinc-400'}>
                      <TrackIcon trackKey={track.key} />
                    </span>
                    <span
                      className={`text-[1rem] font-semibold tracking-tight ${
                        isSelected ? 'text-zinc-50' : 'text-zinc-300 group-hover:text-zinc-100'
                      }`}
                    >
                      {track.title}
                    </span>
                  </div>
                  <ArrowRight
                    size={16}
                    weight="regular"
                    aria-hidden="true"
                    className={`transition-opacity ${
                      isSelected
                        ? 'text-emerald-400 opacity-100'
                        : 'text-zinc-600 opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </div>
                <p className="mt-1.5 pl-7 text-[0.88rem] leading-relaxed text-zinc-400">
                  {track.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Live Specimen Preview */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-6 py-4">
            <span className="font-mono text-[0.76rem] text-zinc-400">
              Sample review workflow — {active.title}
            </span>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[0.72rem] text-emerald-300">
              {active.languages}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ type: 'spring', stiffness: 140, damping: 22 }}
              className="space-y-5 p-6"
            >
              <div className="rounded-xl border border-white/10 bg-[#09090B] p-4">
                <span className="block font-mono text-[0.72rem] text-zinc-500 uppercase">
                  Task prompt
                </span>
                <p className="mt-1.5 text-[0.94rem] leading-relaxed text-zinc-100">
                  {active.samplePrompt}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#09090B]/70 p-4">
                  <div className="flex items-center gap-2 text-[0.82rem] font-medium text-zinc-400">
                    <XCircle size={16} weight="regular" className="text-zinc-500" aria-hidden="true" />
                    <span>Needs revision</span>
                  </div>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-zinc-400">
                    {active.comparisonA}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.04] p-4">
                  <div className="flex items-center gap-2 text-[0.82rem] font-medium text-emerald-300">
                    <CheckCircle size={16} weight="regular" aria-hidden="true" />
                    <span>Passes rubric</span>
                  </div>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-zinc-200">
                    {active.comparisonB}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 text-[0.86rem] text-zinc-400">
                <span className="font-medium text-zinc-200">Deliverables: </span>
                {active.deliverables}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 7 Capabilities Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_CAPABILITIES.map((cap, idx) => (
          <article
            key={cap.title}
            className={`rounded-2xl border border-white/10 bg-[#111114] p-6 transition-colors hover:border-white/20 ${
              idx === CORE_CAPABILITIES.length - 1 ? 'sm:col-span-2' : ''
            }`}
          >
            <h3 className="text-[1rem] font-semibold text-zinc-100">{cap.title}</h3>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-zinc-400">{cap.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
