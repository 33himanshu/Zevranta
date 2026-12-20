'use client';

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle, Sparkle, XCircle } from '@phosphor-icons/react';
import { memo, useEffect, useState } from 'react';
import { WORKBENCH_TASKS } from '@/data/zevranta';

export const HeroWorkbench = memo(function HeroWorkbench() {
  const [taskIdx, setTaskIdx] = useState(0);
  const [picked, setPicked] = useState<'A' | 'B' | null>('B');
  const [autoPlay, setAutoPlay] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!autoPlay || prefersReduced) return;
    const timer = window.setInterval(() => {
      setTaskIdx((prev) => (prev + 1) % WORKBENCH_TASKS.length);
      setPicked('B');
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay, prefersReduced]);

  const task = WORKBENCH_TASKS[taskIdx];
  const selectedOption = picked === 'A' ? task.optionA : picked === 'B' ? task.optionB : null;

  return (
    <MotionConfig reducedMotion="user">
      <div
        onMouseEnter={() => setAutoPlay(false)}
        className="scale-panel relative overflow-hidden rounded-2xl text-zinc-100"
      >
        {/* Subtle violet top hairline glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
        />

        {/* Window Chrome matching Scale AI Text Generator */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.02] px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono text-[0.72rem] font-medium text-zinc-400">
              AI Evaluation Engine
            </span>
          </div>

          <div className="flex gap-1 rounded-md border border-white/[0.07] bg-black/60 p-0.5">
            {WORKBENCH_TASKS.map((item, idx) => {
              const active = idx === taskIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setTaskIdx(idx);
                    setPicked('B');
                  }}
                  className={`relative min-h-[30px] cursor-pointer rounded px-2.5 py-1 text-[0.72rem] font-medium transition-colors ${
                    active ? 'text-white' : 'text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="workbench-tab-pill"
                      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                      className="absolute inset-0 rounded border border-violet-400/40 bg-violet-500/20"
                    />
                  ) : null}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Task Body */}
        <div className="p-5 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-violet-300">
                  <Sparkle size={14} weight="fill" aria-hidden="true" />
                  <span>{task.rubricTitle}</span>
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[0.68rem] text-zinc-400">
                  {task.tag}
                </span>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-black/55 p-4">
                <span className="block font-mono text-[0.66rem] tracking-wider text-zinc-500 uppercase">
                  Prompt
                </span>
                <p className="mt-1.5 text-[0.88rem] leading-relaxed text-zinc-100">{task.prompt}</p>
              </div>

              {/* Clickable Blind Comparison Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(['A', 'B'] as const).map((choice) => {
                  const opt = choice === 'A' ? task.optionA : task.optionB;
                  const isPicked = picked === choice;
                  const isPass = opt.pass;

                  return (
                    <button
                      key={choice}
                      type="button"
                      aria-pressed={isPicked}
                      onClick={() => {
                        setAutoPlay(false);
                        setPicked(choice);
                      }}
                      className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                        isPicked
                          ? isPass
                            ? 'border-violet-400/55 bg-violet-500/[0.12] shadow-[0_0_24px_-12px_rgba(168,85,247,0.6)]'
                            : 'border-amber-400/45 bg-amber-500/[0.09]'
                          : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[0.78rem] font-semibold text-zinc-100">
                          {opt.label}
                        </span>
                        <span className="font-mono text-[0.66rem] text-zinc-400">
                          {isPicked ? 'Selected' : 'Grade'}
                        </span>
                      </div>
                      <p className="mt-2 text-[0.81rem] leading-relaxed text-zinc-300">
                        {opt.text}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Live Rubric Feedback */}
              {selectedOption ? (
                <div
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-[0.81rem] ${
                    selectedOption.pass
                      ? 'border-violet-400/30 bg-violet-500/[0.08] text-violet-100'
                      : 'border-amber-400/30 bg-amber-500/[0.08] text-amber-100'
                  }`}
                >
                  {selectedOption.pass ? (
                    <CheckCircle
                      size={16}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-violet-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      size={16}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <span className="font-semibold">
                      {selectedOption.pass ? 'Passes rubric: ' : 'Needs revision: '}
                    </span>
                    <span className="text-zinc-300">{selectedOption.note}</span>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Auto-cycle indicator */}
        {autoPlay && !prefersReduced ? (
          <div className="h-px w-full bg-white/[0.07]">
            <motion.div
              key={taskIdx}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 5.2, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-400"
            />
          </div>
        ) : null}
      </div>
    </MotionConfig>
  );
});
