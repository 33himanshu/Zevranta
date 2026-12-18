'use client';

import { MagnifyingGlass } from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import { QUESTIONS, REQUIREMENTS } from '@/data/zevranta';

export function ChoiceRecordsSection() {
  const [query, setQuery] = useState('');

  const matchingQuestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUESTIONS;
    return QUESTIONS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="piece-7" id="requirements">
      <h2 className="heading">What you need before applying</h2>

      <div className="records space-y-10">
        {/* Baseline requirements side by side */}
        <dl className="grid grid-cols-1 gap-x-10 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-2">
          {REQUIREMENTS.map((req) => (
            <div key={req.term}>
              <dt className="text-[0.94rem] font-medium text-[#F2EFE9]">{req.term}</dt>
              <dd className="mt-1 text-[0.9rem] leading-relaxed text-[#ABA69D]">{req.detail}</dd>
            </div>
          ))}
        </dl>

        {/* Searchable contributor questions */}
        <div className="border-t border-white/15 pt-7" id="questions">
          <div className="grid max-w-sm gap-2">
            <label htmlFor="question-filter" className="text-[0.88rem] font-medium text-[#F2EFE9]">
              Search common questions
            </label>
            <div className="relative">
              <MagnifyingGlass
                size={16}
                weight="regular"
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#ABA69D]"
              />
              <input
                id="question-filter"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type fees, account, experience..."
                className="w-full border border-white/20 bg-[#181816] py-2.5 pr-3 pl-9 text-[0.9rem] text-[#F2EFE9] placeholder:text-[#7E7971] focus-visible:border-[#2E6F56] focus-visible:outline-none"
              />
            </div>
          </div>

          {matchingQuestions.length === 0 ? (
            <div className="mt-6 border border-white/15 bg-[#181816] p-6">
              <p className="text-[0.95rem] font-medium text-[#F2EFE9]">
                No questions match &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-1 text-[0.86rem] text-[#ABA69D]">
                Clear the search box to see all four contributor questions again.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 cursor-pointer border border-white/20 px-3.5 py-1.5 text-[0.84rem] text-[#F2EFE9] hover:border-white/50"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
              {matchingQuestions.map((item) => (
                <article key={item.q}>
                  <h3 className="text-[0.98rem] font-medium text-[#F2EFE9]">{item.q}</h3>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#ABA69D]">{item.a}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
