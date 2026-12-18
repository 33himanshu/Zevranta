'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { memo, useEffect, useState } from 'react';

const FOCUS_ROTATION = [
  { label: 'Model evaluation', detail: 'A/B preference & factuality rubrics' },
  { label: 'Multilingual ASR', detail: 'Verbatim speech across 8+ languages' },
  { label: 'Software QA', detail: 'Code validation & edge-case checks' },
] as const;

export const HeroOverlapBadge = memo(function HeroOverlapBadge() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % FOCUS_ROTATION.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  const current = FOCUS_ROTATION[index];

  return (
    <div className="relative z-10 mx-4 -mt-8 rounded-2xl border border-white/10 bg-[#111115]/90 p-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_-16px_rgba(0,0,0,0.85)] sm:mx-6 sm:-mt-10 sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <motion.span
              animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inline-flex h-full w-full rounded-full bg-[#34A87A]"
            />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34A87A]" />
          </span>
          <span className="font-mono text-[0.72rem] tracking-wider text-zinc-400 uppercase">
            Active contributor track
          </span>
        </div>
        <span className="font-mono text-[0.72rem] tabular-nums text-zinc-500">
          0{index + 1} / 0{FOCUS_ROTATION.length}
        </span>
      </div>

      <div className="mt-2.5 min-h-[2.75rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
          >
            <p className="text-[0.95rem] font-semibold text-zinc-100">{current.label}</p>
            <p className="text-[0.84rem] text-zinc-400">{current.detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
});
