'use client';

import Image from 'next/image';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { FORM_URL, WORK_TRACKS, type TrackKey, type WorkTrack } from '@/data/zevranta';

interface TrackContextValue {
  selectedKey: TrackKey;
  setSelectedKey: (key: TrackKey) => void;
  selectedTrack: WorkTrack;
}

const TrackContext = createContext<TrackContextValue | null>(null);

export function TrackSelectionProvider({ children }: { children: ReactNode }) {
  const [selectedKey, setSelectedKey] = useState<TrackKey>('eval');
  const selectedTrack =
    WORK_TRACKS.find((track) => track.key === selectedKey) ?? WORK_TRACKS[0];

  return (
    <TrackContext.Provider value={{ selectedKey, setSelectedKey, selectedTrack }}>
      {children}
    </TrackContext.Provider>
  );
}

function useTrackSelection() {
  const ctx = useContext(TrackContext);
  if (!ctx) {
    throw new Error('useTrackSelection must be used inside TrackSelectionProvider');
  }
  return ctx;
}

export function TrackTrySection() {
  const { selectedKey, setSelectedKey, selectedTrack } = useTrackSelection();

  return (
    <section className="piece-4" id="tracks">
      <h2 className="heading">Inspect all four work tracks</h2>

      <div className="work border border-white/15 bg-[#181816] p-6 sm:p-8">
        <p className="text-[0.88rem] text-[#ABA69D]">
          Sample track specification ({selectedTrack.label})
        </p>
        <h3 className="mt-2 text-[1.25rem] font-medium tracking-tight text-[#F2EFE9] sm:text-[1.45rem]">
          {selectedTrack.heading}
        </h3>
        <p className="mt-3 max-w-[56ch] text-[0.96rem] leading-relaxed text-[#CBC6BD]">
          {selectedTrack.summary}
        </p>

        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="text-[0.86rem] leading-relaxed text-[#F2EFE9]">
            {selectedTrack.examplePrompt}
          </p>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
          <div>
            <dt className="text-[0.8rem] text-[#ABA69D]">Deliverables</dt>
            <dd className="mt-1 text-[0.88rem] text-[#F2EFE9]">{selectedTrack.deliverables}</dd>
          </div>
          <div>
            <dt className="text-[0.8rem] text-[#ABA69D]">Languages or stack</dt>
            <dd className="mt-1 text-[0.88rem] text-[#F2EFE9]">{selectedTrack.languages}</dd>
          </div>
        </dl>
      </div>

      <div className="action space-y-4">
        <p className="text-[0.9rem] text-[#ABA69D]">
          Select a work track to inspect what reviewers submit:
        </p>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Select work track">
          {WORK_TRACKS.map((track) => {
            const active = track.key === selectedKey;
            return (
              <button
                key={track.key}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedKey(track.key)}
                className={`cursor-pointer border px-3.5 py-2 text-[0.88rem] font-medium transition-colors active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE9] ${
                  active
                    ? 'border-[#2E6F56] bg-[#2E6F56] text-white'
                    : 'border-white/20 bg-transparent text-[#CBC6BD] hover:border-white/50 hover:text-white'
                }`}
              >
                {track.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ChosenNextSection() {
  const { selectedTrack } = useTrackSelection();

  return (
    <section className="piece-8" id="apply">
      <div className="work space-y-4">
        <div className="overflow-hidden border border-white/15 bg-[#181816]">
          <Image
            src="/images/workflow-desk.jpg"
            alt="Contributor reviewing AI model evaluation work on a laptop"
            width={1200}
            height={800}
            className="aspect-[3/2] w-full object-cover"
          />
          <div className="border-t border-white/10 p-4">
            <p className="text-[0.8rem] text-[#ABA69D]">Selected track from above</p>
            <p className="mt-1 text-[0.95rem] font-medium text-[#F2EFE9]">
              {selectedTrack.label} — {selectedTrack.languages}
            </p>
          </div>
        </div>
      </div>

      <p className="context">
        Applications stay open continuously. Coordinators review new registrations against open
        cohorts in {selectedTrack.label.toLowerCase()} and other tracks, then contact shortlisted
        applicants on WhatsApp or email.
      </p>

      <div className="action space-y-3">
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ts-button"
        >
          Open registration form
        </a>
        <p className="text-[0.84rem] text-[#ABA69D]">
          Free registration. Three short sections, optional PDF resume, no upfront fees.
        </p>
      </div>
    </section>
  );
}
