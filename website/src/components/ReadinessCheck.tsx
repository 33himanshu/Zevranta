'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check } from '@phosphor-icons/react';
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
    <div className="scale-panel mt-8 rounded-2xl p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[0.95rem] font-semibold text-white">
          Quick Eligibility Self-Check
        </h3>
        <span className="font-mono text-[0.74rem] font-medium tabular-nums text-violet-300">
          {count} / {total} checked
        </span>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
        <motion.div
          animate={{ scaleX: count / total }}
          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
          style={{ transformOrigin: 'left' }}
          className="h-full bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-400"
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
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[0.85rem] transition-all active:scale-[0.99] ${
                  isChecked
                    ? 'border-violet-400/50 bg-violet-500/[0.12] text-white'
                    : 'border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:border-white/20'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    isChecked
                      ? 'border-violet-400 bg-violet-500 text-white'
                      : 'border-white/20 bg-black/60'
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
          className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-400/35 bg-violet-500/[0.12] p-3.5"
        >
          <span className="text-[0.84rem] font-medium text-violet-100">
            All set—you meet the baseline requirements.
          </span>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-white px-3.5 py-1.5 text-[0.78rem] font-semibold text-black hover:bg-zinc-200"
          >
            <span>Open Form</span>
            <ArrowRight size={13} weight="bold" aria-hidden="true" />
          </a>
        </motion.div>
      ) : (
        <p className="mt-4 text-[0.78rem] text-zinc-500">
          Tap each requirement above to verify before registering.
        </p>
      )}
    </div>
  );
}
