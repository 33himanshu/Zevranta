'use client';

import { useState } from 'react';
import { WORK_TRACKS, type TrackKey } from '@/data/zevranta';

export function WorkstreamShowcase() {
  const [selectedKey, setSelectedKey] = useState<TrackKey>('eval');
  const activeTrack = WORK_TRACKS.find((track) => track.key === selectedKey) ?? WORK_TRACKS[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
      {/* Selector List */}
      <div className="divide-y divide-white/10 border-y border-white/10" role="tablist" aria-label="Core Workstreams">
        {WORK_TRACKS.map((track) => {
          const isSelected = track.key === selectedKey;
          return (
            <button
              key={track.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedKey(track.key)}
              className={`group relative w-full cursor-pointer py-5 pr-4 pl-5 text-left transition-colors ${
                isSelected ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-4 left-0 w-0.5 transition-colors ${
                  isSelected ? 'bg-blue-500' : 'bg-transparent group-hover:bg-zinc-700'
                }`}
              />
              <div className="flex items-center justify-between gap-4">
                <h3
                  className={`text-[1.04rem] font-semibold tracking-[-0.01em] transition-colors ${
                    isSelected ? 'text-zinc-50' : 'text-zinc-400 group-hover:text-zinc-200'
                  }`}
                >
                  {track.title}
                </h3>
                <span
                  aria-hidden="true"
                  className={`text-sm transition-opacity ${
                    isSelected ? 'text-blue-400 opacity-100' : 'text-zinc-600 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  →
                </span>
              </div>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-zinc-400">
                {track.shortDesc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Specimen Window */}
      <div className="overflow-hidden rounded-xl border border-white/12 bg-[#111115] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-6 py-4">
          <span className="font-mono text-[0.76rem] text-zinc-400">
            {activeTrack.sampleLabel}
          </span>
          <span className="font-mono text-[0.74rem] text-blue-400">{activeTrack.languages}</span>
        </div>

        <div className="p-6 sm:p-7">
          <div className="rounded-lg border border-white/10 bg-[#09090B] p-4 sm:p-5">
            <span className="block font-mono text-[0.72rem] text-zinc-500 uppercase">
              Example workflow focus
            </span>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-zinc-100">
              {activeTrack.samplePrompt}
            </p>
          </div>

          <dl className="mt-6 divide-y divide-white/10 border-t border-white/10">
            {activeTrack.checks.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <dt className="text-[0.86rem] font-medium text-zinc-400 whitespace-nowrap">
                  {item.label}
                </dt>
                <dd className="text-[0.9rem] font-medium text-zinc-100 sm:text-right">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
