'use client';

import {
  ArrowRight,
  BookOpen,
  ChartLineUp,
  Code,
  Flask,
  Scales,
  Sigma,
  Sparkle,
} from '@phosphor-icons/react';
import { FORM_URL } from '@/data/zevranta';

type DomainKey =
  | 'generalist'
  | 'math'
  | 'chemistry'
  | 'law'
  | 'history'
  | 'coding'
  | 'data-science';

const COMMUNITY_DOMAINS: readonly { key: DomainKey; label: string }[] = [
  { key: 'generalist', label: 'Generalist' },
  { key: 'math', label: 'Math' },
  { key: 'chemistry', label: 'Chemistry' },
  { key: 'law', label: 'Law' },
  { key: 'history', label: 'History' },
  { key: 'coding', label: 'Coding' },
  { key: 'data-science', label: 'Data Science' },
];

function DomainBadgeIcon({ domainKey }: { domainKey: DomainKey }) {
  const Icon =
    domainKey === 'generalist'
      ? Sparkle
      : domainKey === 'math'
        ? Sigma
        : domainKey === 'chemistry'
          ? Flask
          : domainKey === 'law'
            ? Scales
            : domainKey === 'history'
              ? BookOpen
              : domainKey === 'coding'
                ? Code
                : ChartLineUp;

  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-white text-[#120f17] shadow-xs transition-transform duration-200 group-hover:scale-105">
      <Icon size={18} weight="bold" aria-hidden="true" />
    </span>
  );
}

export function SpecializationGrid() {
  return (
    <div className="scale-panel mx-auto max-w-7xl rounded-[24px] px-6 py-12 sm:px-12 sm:py-16">
      {/* Top Header Row */}
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-start">
        <div>
          <h2 className="text-balance text-[clamp(1.9rem,3.6vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
            Join a community of innovators
          </h2>
          <p className="mt-3 max-w-[46ch] text-[0.94rem] leading-[1.55] text-zinc-400">
            Our AI trainers come from all backgrounds and have expertise in everything from organic
            chemistry to creative writing.
          </p>
        </div>

        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[0.72rem] font-medium tracking-[0.08em] text-white uppercase whitespace-nowrap transition-colors hover:border-violet-400/50 hover:bg-white/[0.06]"
        >
          <span>ALL OPPORTUNITIES</span>
          <ArrowRight size={13} weight="bold" aria-hidden="true" />
        </a>
      </div>

      {/* 4x2 Domain Card Grid */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {COMMUNITY_DOMAINS.map((domain) => (
          <a
            key={domain.key}
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[192px] flex-col justify-between rounded-[18px] border border-white/[0.07] bg-white/[0.04] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50"
          >
            <div>
              <DomainBadgeIcon domainKey={domain.key} />
              <h3 className="mt-5 text-[1.12rem] font-semibold tracking-[-0.015em] text-white">
                {domain.label}
              </h3>
            </div>

            <span className="inline-flex items-center gap-2 text-[0.82rem] font-medium text-zinc-400 transition-colors group-hover:text-white">
              <span>Learn more</span>
              <ArrowRight
                size={13}
                weight="regular"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
          </a>
        ))}

        {/* 8th Outlined Discovery Card */}
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[192px] flex-col justify-between rounded-[18px] border border-white/[0.16] bg-transparent p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50"
        >
          <h3 className="text-[1.12rem] font-semibold leading-[1.35] tracking-[-0.015em] text-white">
            And 30+ other
            <br />
            expert domains
          </h3>

          <span className="inline-flex items-center gap-2 text-[0.82rem] font-medium text-white">
            <span>Discover</span>
            <ArrowRight
              size={13}
              weight="regular"
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </a>
      </div>
    </div>
  );
}
