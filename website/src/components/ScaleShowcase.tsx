'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import { useState } from 'react';
import { FORM_URL } from '@/data/zevranta';

interface LabelingModality {
  key: '3d' | 'image' | 'mapping' | 'text' | 'audio';
  label: string;
  description: string;
  metric: string;
  badge: string;
}

const MODALITIES: readonly LabelingModality[] = [
  {
    key: '3d',
    label: '3D',
    description:
      'Spatial bounding checks, depth verification, and object-track audits performed by rubric-calibrated teams with human-in-the-loop QA.',
    metric: 'Frame-level precision',
    badge: 'Spatial QA',
  },
  {
    key: 'image',
    label: 'Image',
    description:
      'Prompt-to-image alignment grading, visual grounding, artifact detection, and taxonomy tagging across high-volume datasets.',
    metric: 'Multi-pass audits',
    badge: 'Multimodal',
  },
  {
    key: 'mapping',
    label: 'Mapping',
    description:
      'Entity extraction, schema mapping, and structured policy validation turning messy raw sources into clean training corpora.',
    metric: 'Schema verified',
    badge: 'Structured Data',
  },
  {
    key: 'text',
    label: 'Text',
    description:
      'RLHF preference ranking, SFT golden responses, safety checks, and reasoning verification across English, Hindi, and Indic languages.',
    metric: 'Rubric calibrated',
    badge: 'RLHF & SFT',
  },
  {
    key: 'audio',
    label: 'Audio',
    description:
      'Clean voice collection, speaker diarization, and verbatim time-aligned transcription for English, Hindi, Hinglish, and regional ASR.',
    metric: '8+ languages',
    badge: 'Speech ASR',
  },
];

const ARCH_LAYERS = [
  {
    title: 'Fine-Tuning and RLHF',
    detail:
      'Adapt foundation models with human preference rankings, rubric-graded evaluations, and golden SFT demonstrations.',
  },
  {
    title: 'Foundation Models',
    detail:
      'Support evaluation workflows across leading LLM, multimodal, code, and speech model families.',
  },
  {
    title: 'Enterprise Data',
    detail:
      'Turn domain-specific guidelines, edge cases, and India multilingual expertise into reliable production benchmarks.',
  },
] as const;

function DataCloudVisual({ activeKey }: { activeKey: LabelingModality['key'] }) {
  const tintClass =
    activeKey === 'audio'
      ? 'bg-violet-500/18'
      : activeKey === 'image'
        ? 'bg-blue-500/18'
        : activeKey === 'text'
          ? 'bg-fuchsia-500/18'
          : activeKey === 'mapping'
            ? 'bg-sky-500/18'
            : 'bg-purple-500/12';

  return (
    <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-black">
      <Image
        src="/images/data-labeling-lidar.jpg"
        alt="3D LiDAR point cloud spatial data labeling scan"
        fill
        sizes="(max-width: 1024px) 100vw, 560px"
        className="object-cover opacity-95 mix-blend-screen transition-transform duration-500 hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${tintClass} mix-blend-color transition-colors duration-300`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"
      />
    </div>
  );
}

function ArchitectureBarsVisual() {
  return (
    <div className="relative aspect-[4/3] w-full max-w-[270px] overflow-hidden">
      <Image
        src="/images/ai-architecture-bars.jpg"
        alt="3D isometric ascending AI architecture monolith bars"
        fill
        sizes="270px"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 58%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 80% at 50% 50%, #000 58%, transparent 100%)',
        }}
        className="object-contain mix-blend-screen"
      />
    </div>
  );
}

export function ScaleShowcase() {
  const [activeKey, setActiveKey] = useState<LabelingModality['key']>('3d');
  const active = MODALITIES.find((m) => m.key === activeKey) ?? MODALITIES[0];

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      {/* Left Card — Data Labeling (Scale AI tabbed showcase) */}
      <div className="scale-panel relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
        />

        <div>
          <h3 className="text-[1.45rem] font-medium tracking-[-0.02em] text-white sm:text-[1.65rem]">
            Data Labeling
          </h3>
          <p className="mt-1.5 text-[0.9rem] text-zinc-400">
            The best quality data to fuel the best performing models
          </p>

          {/* Scale-style minimal pill tab bar */}
          <div
            className="mt-6 flex max-w-full flex-nowrap items-center gap-0.5 overflow-x-auto rounded-full border border-white/[0.1] bg-black/60 p-1 sm:w-fit sm:gap-1"
            role="tablist"
            aria-label="Data labeling modalities"
          >
            {MODALITIES.map((tab) => {
              const isSelected = tab.key === activeKey;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveKey(tab.key)}
                  className={`relative shrink-0 cursor-pointer rounded-full px-2.5 py-1.5 text-[0.76rem] font-medium whitespace-nowrap transition-colors sm:px-3.5 sm:text-[0.78rem] ${
                    isSelected ? 'text-white' : 'text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="data-labeling-pill"
                      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      className="absolute inset-0 rounded-full border border-white/20 bg-white/[0.1]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.key}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
              className="mt-5"
            >
              <p className="max-w-[52ch] text-[0.88rem] leading-relaxed text-zinc-300">
                {active.description}
              </p>
              <div className="mt-3 flex items-center gap-3 font-mono text-[0.72rem] text-zinc-400">
                <span className="rounded border border-violet-400/30 bg-violet-500/10 px-2 py-0.5 text-violet-300">
                  {active.badge}
                </span>
                <span>{active.metric}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <DataCloudVisual activeKey={activeKey} />
      </div>

      {/* Right Card — Generative AI Architecture (Scale AI isometric bar stack) */}
      <div className="scale-panel relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/45 to-transparent"
        />

        <div className="text-center">
          <span className="font-mono text-[0.66rem] font-medium tracking-[0.16em] text-zinc-500 uppercase">
            AI for the Enterprise
          </span>
          <h3 className="mt-2 text-[1.45rem] font-medium tracking-[-0.02em] text-white sm:text-[1.65rem]">
            Generative AI Architecture
          </h3>
          <p className="mx-auto mt-2 max-w-[44ch] text-[0.88rem] leading-relaxed text-zinc-400">
            Whether you&apos;re building your own models or applying foundation models to your
            business, data remains the biggest bottleneck to AI.
          </p>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="scale-btn-primary mt-5 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[0.78rem] font-medium text-white transition-all active:scale-[0.98]"
          >
            <span>Join the Network</span>
            <ArrowRight size={12} weight="bold" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 items-end gap-6 sm:grid-cols-[1fr_230px]">
          <div className="divide-y divide-white/[0.08]">
            {ARCH_LAYERS.map((layer) => (
              <div key={layer.title} className="py-3.5 first:pt-0 last:pb-0">
                <h4 className="text-[0.86rem] font-medium text-white">{layer.title}</h4>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-zinc-400">{layer.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <ArchitectureBarsVisual />
          </div>
        </div>
      </div>
    </div>
  );
}
