'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CaretDown } from '@phosphor-icons/react';
import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/zevranta';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0E1118]/90">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="px-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-white"
            >
              <span className="text-[0.96rem] font-medium text-zinc-100">{item.q}</span>
              <CaretDown
                size={16}
                weight="regular"
                aria-hidden="true"
                className={`shrink-0 text-zinc-400 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-blue-400' : ''
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-6 text-[0.9rem] leading-relaxed text-zinc-400">{item.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
