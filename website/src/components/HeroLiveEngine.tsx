'use client';

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle, Sparkle } from '@phosphor-icons/react';
import Image from 'next/image';
import { memo, useEffect, useState } from 'react';
import { LIVE_HERO_SCENARIOS } from '@/data/zevranta';

export const HeroLiveEngine = memo(function HeroLiveEngine() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LIVE_HERO_SCENARIOS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced]);

  const current = LIVE_HERO_SCENARIOS[activeIndex];

  return (
    <MotionConfig reducedMotion="user">
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0C0E14] shadow-[0_32px_90px_-24px_rgba(37,99,235,0.32),inset_0_1px_0_rgba(255,255,255,0.1)]"
    >
      {/* Ambient studio surface texture */}
      <div className="relative h-44 w-full overflow-hidden sm:h-52">
        <Image
          src="/images/hero-studio.jpg"
          alt="Layered dark studio architectural glass and brushed aluminum"
          width={1408}
          height={768}
          priority
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0C0E14]/45 to-[#0C0E14]"
        />

        {/* Floating Live Track Pill */}
        <div className="absolute top-4 right-4 left-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B10]/80 px-3 py-1 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              {!prefersReduced ? (
                <motion.span
                  animate={{ scale: [1, 2, 1], opacity: [0.85, 0, 0.85] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                />
              ) : null}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[0.72rem] font-medium text-zinc-100">
              Live QA Simulation
            </span>
          </div>

          <div className="flex gap-1.5 rounded-full border border-white/12 bg-[#090B10]/85 p-1 backdrop-blur-md">
            {LIVE_HERO_SCENARIOS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative min-h-[34px] cursor-pointer rounded-full px-3 py-1 text-[0.72rem] font-medium transition-colors ${
                    active ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="hero-pill-bg"
                      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                      className="absolute inset-0 rounded-full bg-zinc-100"
                    />
                  ) : null}
                  <span className="relative z-10">{item.id.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Live Scenario Card Body */}
      <div className="relative -mt-6 px-5 pb-6 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 150, damping: 22 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-blue-300">
                <Sparkle size={15} weight="fill" aria-hidden="true" />
                <span>{current.badge}</span>
              </div>
              <span className="font-mono text-[0.72rem] text-zinc-400">{current.track}</span>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#07080D] p-4">
              <p className="text-[0.9rem] leading-relaxed text-zinc-100">{current.prompt}</p>
            </div>

            <div className="grid gap-2">
              {current.checks.map((chk, idx) => (
                <motion.div
                  key={chk.label}
                  initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08, type: 'spring', stiffness: 180, damping: 24 }}
                  className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] px-3.5 py-2 text-[0.82rem]"
                >
                  <div className="flex items-center gap-2 text-zinc-200">
                    <CheckCircle
                      size={15}
                      weight="fill"
                      className="text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{chk.label}</span>
                  </div>
                  <span className="font-mono text-[0.7rem] text-emerald-300">{chk.status}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[0.76rem]">
              <span className="text-zinc-400">{current.languages}</span>
              <span className="font-mono text-zinc-500">India Contributor Network</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Smooth Progress Timer Line */}
        {!paused && !prefersReduced ? (
          <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              key={activeIndex}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3.8, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
            />
          </div>
        ) : null}
      </div>
    </div>
    </MotionConfig>
  );
});
