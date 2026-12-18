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
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[0.96rem] font-semibold text-slate-950">
          Quick Eligibility Self-Check
        </h3>
        <span className="font-mono text-[0.76rem] font-medium tabular-nums text-blue-600">
          {count} / {total} checked
        </span>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <motion.div
          animate={{ scaleX: count / total }}
          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
          style={{ transformOrigin: 'left' }}
          className="h-full bg-gradient-to-r from-blue-600 to-emerald-500"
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
                    ? 'border-emerald-300 bg-emerald-50 text-slate-950'
                    : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    isChecked
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-300 bg-white'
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
          className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5"
        >
          <span className="text-[0.84rem] font-medium text-emerald-900">
            All set—you meet the baseline requirements.
          </span>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-950 px-3.5 py-1.5 text-[0.8rem] font-semibold text-white hover:bg-blue-600"
          >
            <span>Open Form</span>
            <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
          </a>
        </motion.div>
      ) : (
        <p className="mt-4 text-[0.78rem] text-slate-500">
          Tap each requirement above to verify before registering.
        </p>
      )}
    </div>
  );
}
