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
        className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] text-slate-100 shadow-[0_28px_70px_-20px_rgba(15,23,42,0.45)]"
      >
        {/* Top Window Chrome & Domain Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0F172A] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[0.74rem] font-medium text-slate-300">
              Evaluation Workbench
            </span>
          </div>

          <div className="flex gap-1 rounded-lg bg-slate-950/80 p-1">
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
                  className={`relative min-h-[32px] cursor-pointer rounded-md px-2.5 py-1 text-[0.74rem] font-medium transition-colors ${
                    active ? 'text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="workbench-tab-pill"
                      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                      className="absolute inset-0 rounded-md bg-white"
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
                <span className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-blue-300">
                  <Sparkle size={14} weight="fill" aria-hidden="true" />
                  <span>{task.rubricTitle}</span>
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[0.7rem] text-slate-300">
                  {task.tag}
                </span>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-950/70 p-4">
                <span className="block font-mono text-[0.68rem] text-slate-400 uppercase">
                  Prompt
                </span>
                <p className="mt-1 text-[0.88rem] leading-relaxed text-slate-100">{task.prompt}</p>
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
                      onClick={() => {
                        setAutoPlay(false);
                        setPicked(choice);
                      }}
                      className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all active:scale-[0.99] ${
                        isPicked
                          ? isPass
                            ? 'border-emerald-400/60 bg-emerald-500/10'
                            : 'border-amber-400/50 bg-amber-500/10'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[0.78rem] font-semibold text-slate-200">
                          {opt.label}
                        </span>
                        <span className="font-mono text-[0.68rem] text-slate-400">
                          {isPicked ? 'Selected' : 'Tap to grade'}
                        </span>
                      </div>
                      <p className="mt-2 text-[0.82rem] leading-relaxed text-slate-300">
                        {opt.text}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Live Rubric Feedback */}
              {selectedOption ? (
                <div
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-[0.82rem] ${
                    selectedOption.pass
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100'
                      : 'border-amber-400/30 bg-amber-500/10 text-amber-100'
                  }`}
                >
                  {selectedOption.pass ? (
                    <CheckCircle
                      size={17}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      size={17}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <span className="font-semibold">
                      {selectedOption.pass ? 'Passes rubric: ' : 'Needs revision: '}
                    </span>
                    <span className="text-slate-200">{selectedOption.note}</span>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Auto-cycle indicator */}
        {autoPlay && !prefersReduced ? (
          <div className="h-0.5 w-full bg-white/10">
            <motion.div
              key={taskIdx}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 5.2, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
            />
          </div>
        ) : null}
      </div>
    </MotionConfig>
  );
});
