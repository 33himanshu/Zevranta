'use client';

import { MagnifyingGlass } from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import { FAQ_ITEMS, type FaqTopic } from '@/data/zevranta';

const TOPICS: readonly { key: FaqTopic; label: string }[] = [
  { key: 'all', label: 'All questions' },
  { key: 'accounts', label: 'Accounts & fees' },
  { key: 'eligibility', label: 'Eligibility' },
  { key: 'process', label: 'Onboarding' },
];

export function SearchableFaq() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<FaqTopic>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesTopic = topic === 'all' || item.topic === topic;
      const matchesQuery =
        !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [query, topic]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid w-full max-w-sm gap-2">
          <label htmlFor="faq-search" className="text-[0.84rem] font-medium text-zinc-300">
            Search contributor questions
          </label>
          <div className="relative">
            <MagnifyingGlass
              size={16}
              weight="regular"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-500"
            />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try fees, ID, laptop, experience..."
              className="w-full rounded-lg border border-white/12 bg-[#111114] py-2.5 pr-3 pl-9 text-[0.9rem] text-zinc-100 placeholder:text-zinc-500 focus-visible:border-[#34A87A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34A87A]/40"
            />
          </div>
          <p className="text-[0.78rem] text-zinc-500">
            Filter by keyword or pick a category.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter Questions">
          {TOPICS.map((item) => {
            const active = topic === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTopic(item.key)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 text-[0.82rem] font-medium transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34A87A] ${
                  active
                    ? 'border-[#34A87A]/50 bg-[#34A87A]/15 text-zinc-50'
                    : 'border-white/10 bg-[#111114] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#111114] p-8 text-center">
          <p className="text-[0.96rem] font-medium text-zinc-200">
            No matching questions found for &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1.5 text-[0.86rem] text-zinc-400">
            Clear your search or switch back to all questions to browse everything.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTopic('all');
            }}
            className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/[0.04] px-4 py-2 text-[0.84rem] font-medium text-zinc-100 transition-colors hover:bg-white/[0.08] active:scale-[0.98]"
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-10 divide-y divide-white/10 border-y border-white/10 md:grid-cols-2 md:divide-y-0">
          {filtered.map((item) => (
            <article
              key={item.q}
              className="border-white/10 py-6 md:border-b md:nth-last-[-n+2]:border-b-0"
            >
              <h3 className="text-[0.98rem] font-semibold tracking-tight text-zinc-100">
                {item.q}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-zinc-400">{item.a}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
