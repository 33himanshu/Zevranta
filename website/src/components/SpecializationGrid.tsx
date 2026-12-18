'use client';

import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import {
  ChartBar,
  Code,
  Database,
  Image as ImageIcon,
  ShieldCheck,
  Waveform,
} from '@phosphor-icons/react';
import { SPECIALIZATIONS } from '@/data/zevranta';

function SpecIcon({ specKey }: { specKey: string }) {
  switch (specKey) {
    case 'rlhf':
      return <ShieldCheck size={20} weight="regular" aria-hidden="true" />;
    case 'code':
      return <Code size={20} weight="regular" aria-hidden="true" />;
    case 'audio':
      return <Waveform size={20} weight="regular" aria-hidden="true" />;
    case 'vision':
      return <ImageIcon size={20} weight="regular" aria-hidden="true" />;
    case 'annotation':
      return <Database size={20} weight="regular" aria-hidden="true" />;
    default:
      return <ChartBar size={20} weight="regular" aria-hidden="true" />;
  }
}

const BAR_HEIGHTS = [0.4, 0.85, 0.55, 0.95, 0.65, 0.45, 0.8, 0.6];

export function SpecializationGrid() {
  const prefersReduced = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SPECIALIZATIONS.map((spec) => (
          <motion.article
            key={spec.key}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] transition-colors hover:border-blue-300 hover:shadow-[0_18px_36px_-18px_rgba(37,99,235,0.18)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <SpecIcon specKey={spec.key} />
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[0.7rem] font-medium text-slate-600">
                  {spec.badge}
                </span>
              </div>

              <h3 className="mt-5 text-[1.1rem] font-semibold tracking-tight text-slate-950">
                {spec.title}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-600">{spec.description}</p>

              {/* Animated speech visualizer specifically inside Audio card */}
              {spec.key === 'audio' ? (
                <div
                  aria-hidden="true"
                  className="mt-4 flex h-9 items-center justify-between gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3"
                >
                  {BAR_HEIGHTS.map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        prefersReduced
                          ? { scaleY: h }
                          : { scaleY: [h, Math.min(1, h + 0.3), Math.max(0.25, h - 0.2), h] }
                      }
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : {
                              duration: 1.3 + (i % 3) * 0.25,
                              repeat: Infinity,
                              ease: 'easeInOut',
                              delay: i * 0.08,
                            }
                      }
                      style={{ originY: 0.5 }}
                      className="h-5 w-1.5 rounded-full bg-gradient-to-t from-blue-600 to-emerald-500"
                    />
                  ))}
                </div>
              ) : null}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
              {spec.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-[0.74rem] font-medium text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </MotionConfig>
  );
}
