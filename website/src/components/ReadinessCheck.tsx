'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from '@phosphor-icons/react';
import { useState } from 'react';
import { ELIGIBILITY_LIST, FORM_URL } from '@/data/zevranta';

export function ReadinessCheck() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  function toggleItem(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const count = checkedIds.length;
  const total = ELIGIBILITY_LIST.length;
  const allReady = count === total;

  return (
    <div className="mt-8 rounded-2xl border border-white/12 bg-[#0E1118] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[0.94rem] font-semibold text-zinc-100">
          Interactive Eligibility Check
        </h3>
        <span className="font-mono text-[0.74rem] tabular-nums text-blue-300">
          {count} / {total} checked
        </span>
      </div>

      {/* Smooth animated progress bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          animate={{ scaleX: count / total }}
          transition={{ type: 'spring', stiffness: 160, damping: 24 }}
          style={{ transformOrigin: 'left' }}
          className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
        />
      </div>

      <ul className="mt-5 grid gap-2.5">
        {ELIGIBILITY_LIST.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={isChecked}
                onClick={() => toggleItem(item.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[0.86rem] transition-all active:scale-[0.99] ${
                  isChecked
                    ? 'border-emerald-400/40 bg-emerald-500/[0.08] text-zinc-100'
                    : 'border-white/10 bg-[#07080D]/80 text-zinc-300 hover:border-white/25'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    isChecked
                      ? 'border-emerald-400 bg-emerald-400 text-zinc-950'
                      : 'border-white/25 bg-transparent'
                  }`}
                >
                  {isChecked ? <Check size={13} weight="bold" aria-hidden="true" /> : null}
                </span>
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {allReady ? (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5"
        >
          <span className="text-[0.84rem] font-medium text-emerald-200">
            You meet every baseline requirement.
          </span>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-3.5 py-1.5 text-[0.8rem] font-semibold text-zinc-950 hover:bg-white"
          >
            <span>Apply now</span>
            <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
          </a>
        </motion.div>
      ) : (
        <p className="mt-4 text-[0.78rem] text-zinc-500">
          Tap each requirement above to verify your readiness before opening the form.
        </p>
      )}
    </div>
  );
}
