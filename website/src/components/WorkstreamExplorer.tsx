'use client';

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  Code,
  ShieldCheck,
  SlidersHorizontal,
  Waveform,
  XCircle,
} from '@phosphor-icons/react';
import { memo, useEffect, useState } from 'react';
import {
  AUDIO_LANGUAGES,
  CORE_CAPABILITIES,
  PIPELINE_PULSE_ITEMS,
  WORK_TRACKS,
  type TrackKey,
} from '@/data/zevranta';
import { SpotlightCard } from './SpotlightCard';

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

const WAVE_BARS = [0.35, 0.72, 0.95, 0.55, 0.85, 0.45, 0.9, 0.65, 0.4, 0.78, 0.52, 0.88];

const SpeechWaveformCard = memo(function SpeechWaveformCard() {
  const prefersReduced = useReducedMotion();

  return (
    <SpotlightCard className="p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[0.72rem] font-medium text-blue-300 uppercase">
          Multilingual ASR &amp; Audio
        </span>
        <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 font-mono text-[0.7rem] text-blue-300">
          8+ Languages
        </span>
      </div>

      <h3 className="mt-3 text-[1.15rem] font-semibold tracking-tight text-zinc-50">
        Clean speech recording and verbatim transcription
      </h3>
      <p className="mt-1.5 text-[0.88rem] leading-relaxed text-zinc-400">
        Native speakers capture natural audio and align transcripts down to speaker turns.
      </p>

      {/* Live 60fps Animated Waveform */}
      <div
        aria-hidden="true"
        className="mt-6 flex h-14 items-center justify-between gap-1.5 rounded-xl border border-white/10 bg-[#07080D] px-4"
      >
        {WAVE_BARS.map((height, i) => (
          <motion.span
            key={i}
            animate={
              prefersReduced
                ? { scaleY: height }
                : {
                    scaleY: [height, Math.min(1, height + 0.35), Math.max(0.2, height - 0.25), height],
                  }
            }
            transition={
              prefersReduced
                ? { duration: 0 }
                : {
                    duration: 1.4 + (i % 4) * 0.25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.08,
                  }
            }
            style={{ originY: 0.5 }}
            className="h-9 w-1.5 rounded-full bg-gradient-to-t from-blue-500 to-emerald-400"
          />
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {AUDIO_LANGUAGES.map((lang) => (
          <span
            key={lang}
            className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.76rem] font-medium text-zinc-300 transition-colors hover:border-blue-400/40 hover:text-white"
          >
            {lang}
          </span>
        ))}
      </div>
    </SpotlightCard>
  );
});

const PipelineReorderCard = memo(function PipelineReorderCard() {
  const [items, setItems] = useState([...PIPELINE_PULSE_ITEMS]);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setItems((prev) => {
        const next = [...prev];
        const first = next.shift();
        if (first) next.push(first);
        return next;
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  return (
    <SpotlightCard className="p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[0.72rem] font-medium text-emerald-300 uppercase">
          Quality Loop
        </span>
        <span className="font-mono text-[0.7rem] text-zinc-400">Continuous calibration</span>
      </div>

      <h3 className="mt-3 text-[1.15rem] font-semibold tracking-tight text-zinc-50">
        How active batches stay accurate
      </h3>

      <ul className="mt-5 grid gap-2.5">
        {items.map((entry, idx) => (
          <motion.li
            key={entry.id}
            layout
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className={`rounded-xl border px-3.5 py-2.5 ${
              idx === 0
                ? 'border-emerald-400/40 bg-emerald-500/[0.08]'
                : 'border-white/[0.08] bg-[#07080D]/80'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.86rem] font-medium text-zinc-100">{entry.stage}</span>
              {idx === 0 ? (
                <span className="font-mono text-[0.68rem] text-emerald-300">Active stage</span>
              ) : null}
            </div>
            <p className="mt-0.5 text-[0.78rem] text-zinc-400">{entry.detail}</p>
          </motion.li>
        ))}
      </ul>
    </SpotlightCard>
  );
});

export function WorkstreamExplorer() {
  const [selectedKey, setSelectedKey] = useState<TrackKey>('eval');
  const active = WORK_TRACKS.find((item) => item.key === selectedKey) ?? WORK_TRACKS[0];

  return (
    <MotionConfig reducedMotion="user">
    <div className="space-y-10">
      {/* Interactive Split Explorer */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div
          className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0E1118]/90"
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
                className={`group relative w-full cursor-pointer p-5 text-left transition-colors ${
                  isSelected ? 'bg-blue-500/[0.08]' : 'hover:bg-white/[0.03]'
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="track-pill-bar"
                    transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                    className="absolute inset-y-3 left-0 w-0.5 bg-gradient-to-b from-blue-400 to-emerald-400"
                  />
                ) : null}

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className={isSelected ? 'text-blue-400' : 'text-zinc-400'}>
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
                    className={`transition-transform duration-200 ${
                      isSelected
                        ? 'translate-x-0 text-blue-400 opacity-100'
                        : '-translate-x-1 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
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
        <SpotlightCard className="bg-[#0E1118]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-6 py-4">
            <span className="font-mono text-[0.76rem] text-zinc-300">
              Sample review workflow — {active.title}
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.72rem] text-emerald-300">
              {active.languages}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 160, damping: 24 }}
              className="space-y-5 p-6"
            >
              <div className="rounded-xl border border-white/10 bg-[#07080D] p-4">
                <span className="block font-mono text-[0.72rem] text-blue-300 uppercase">
                  Task prompt
                </span>
                <p className="mt-1.5 text-[0.94rem] leading-relaxed text-zinc-100">
                  {active.samplePrompt}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#07080D]/80 p-4">
                  <div className="flex items-center gap-2 text-[0.82rem] font-medium text-zinc-400">
                    <XCircle size={16} weight="regular" className="text-rose-400/80" aria-hidden="true" />
                    <span>Needs revision</span>
                  </div>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-zinc-400">
                    {active.comparisonA}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4">
                  <div className="flex items-center gap-2 text-[0.82rem] font-medium text-emerald-300">
                    <CheckCircle size={16} weight="fill" aria-hidden="true" />
                    <span>Passes rubric</span>
                  </div>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-zinc-100">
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
        </SpotlightCard>
      </div>

      {/* Motion-Engine Live Bento Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <SpeechWaveformCard />
        <PipelineReorderCard />
      </div>

      {/* Spotlight Capabilities Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_CAPABILITIES.map((cap, idx) => (
          <SpotlightCard
            key={cap.title}
            className={`p-6 ${idx === CORE_CAPABILITIES.length - 1 ? 'sm:col-span-2' : ''}`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[1rem] font-semibold text-zinc-100">{cap.title}</h3>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[0.68rem] text-blue-300">
                {cap.tag}
              </span>
            </div>
            <p className="mt-2.5 text-[0.88rem] leading-relaxed text-zinc-400">{cap.desc}</p>
          </SpotlightCard>
        ))}
      </div>
    </div>
    </MotionConfig>
  );
}
