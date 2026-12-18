import { BrandMark } from '@/components/BrandMark';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { CapabilityMatrix } from '@/components/CapabilityMatrix';
import { SiteHeader } from '@/components/SiteHeader';
import {
  CONTRIBUTE_PILLS,
  DELIVERY_STEPS,
  FORM_URL,
  HERO_METRICS,
  NAV_LINKS,
  ROADMAP_PHASES,
} from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="hero-blueprint border-b border-slate-200 py-[4.5rem]">
          <div className="mx-auto grid w-[min(1160px,calc(100%-2.5rem))] grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_0.95fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-[0.72rem] font-medium tracking-[0.06em] text-slate-600 shadow-xs sm:rounded-full">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 shadow-[0_0_0_3px_rgba(5,150,105,0.16)]" />
                <span>AI DATA EVALUATION, ANNOTATION &amp; RESEARCH OPERATIONS</span>
              </div>

              <h1 className="mt-5 mb-4 text-[clamp(2.35rem,4.4vw,3.6rem)] font-extrabold leading-[1.07] tracking-[-0.03em] text-[#0b1120]">
                Precision human intelligence for{' '}
                <em className="font-serif font-normal italic text-blue-700">reliable</em> AI systems.
              </h1>

              <p className="mb-7 max-w-[56ch] text-[1.08rem] text-slate-600">
                <strong className="font-bold text-[#0b1120]">Zevranta Technologies</strong> partners
                with AI platforms, model developers, and technology enterprises to power human model
                evaluation, RLHF &amp; SFT data creation, multimodal labelling, and AI benchmarking at
                scale.
              </p>

              <div className="mb-9 flex flex-wrap gap-3.5">
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0b1120] px-5 py-3.5 text-[0.96rem] font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-700"
                >
                  Explore What We Do
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-[0.96rem] font-semibold text-[#0b1120] whitespace-nowrap transition-colors hover:border-[#0b1120]"
                >
                  Join Contributor Network
                </a>
              </div>

              <dl className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.title}>
                    <dt className="text-[0.95rem] font-bold text-[#0b1120]">{metric.title}</dt>
                    <dd className="mt-1 text-[0.84rem] text-slate-500">{metric.subtitle}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <CapabilityMatrix />
          </div>
        </section>

        {/* What We Do / Capabilities */}
        <CapabilitiesSection />

        {/* How We Deliver (Dark Contrast Section) */}
        <section className="bg-[#0b1120] py-[4.75rem] text-slate-50" id="delivery">
          <div className="mx-auto w-[min(1160px,calc(100%-2.5rem))]">
            <div className="mb-9 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-block font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-blue-400">
                  02 // HOW WE DELIVER
                </span>
                <h2 className="mt-2 max-w-[22ch] text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] text-white">
                  Structured execution built for accuracy at scale.
                </h2>
              </div>
              <p className="max-w-[46ch] text-[0.98rem] text-slate-400">
                From rubric alignment to multi-pass quality audits, our workflow turns complex AI
                evaluation requirements into repeatable, measurable output.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {DELIVERY_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="rounded-[14px] border border-white/12 bg-[#131c31] p-6"
                >
                  <span className="mb-2.5 inline-block font-mono text-[0.78rem] font-semibold text-emerald-400">
                    {step.index}
                  </span>
                  <h3 className="mb-2 text-[1.02rem] font-bold text-white">{step.title}</h3>
                  <p className="text-[0.9rem] text-slate-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Are Building / Roadmap */}
        <section className="py-[4.75rem]" id="roadmap">
          <div className="mx-auto w-[min(1160px,calc(100%-2.5rem))]">
            <div className="mb-9 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-block font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-blue-700">
                  03 // WHAT WE&apos;RE BUILDING
                </span>
                <h2 className="mt-2 max-w-[22ch] text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0b1120]">
                  Our roadmap for next-generation AI data operations.
                </h2>
              </div>
              <p className="max-w-[46ch] text-[0.98rem] text-slate-600">
                Zevranta Technologies is expanding from core evaluation services into specialized,
                scalable infrastructure for AI platforms and enterprise model teams.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ROADMAP_PHASES.map((phase) => (
                <div
                  key={phase.badge}
                  className="rounded-[14px] border border-slate-200 bg-white p-6"
                >
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[0.72rem] text-blue-700">
                    {phase.badge}
                  </span>
                  <h3 className="mt-3 mb-4 text-[1.08rem] font-bold text-[#0b1120]">
                    {phase.title}
                  </h3>
                  <ul className="grid gap-2.5 text-[0.91rem] text-slate-600">
                    {phase.bullets.map((bullet) => (
                      <li key={bullet} className="relative pl-5">
                        <span
                          aria-hidden="true"
                          className="absolute left-0 font-bold text-emerald-600"
                        >
                          ✓
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contributor Network CTA */}
        <section className="border-t border-slate-200 bg-slate-100 py-[4.75rem]" id="contribute">
          <div className="mx-auto grid w-[min(1160px,calc(100%-2.5rem))] grid-cols-1 items-center gap-9 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-block font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-blue-700">
                04 // WORK WITH US
              </span>
              <h2 className="mt-2 mb-3.5 text-[clamp(1.75rem,3vw,2.3rem)] font-bold leading-[1.15] text-[#0b1120]">
                Interested in contributing to upcoming AI projects?
              </h2>
              <p className="mb-6 text-slate-600">
                We are building a reliable network of evaluators, annotators, linguists, researchers,
                and software specialists. Submit your profile to be considered as new projects open.
              </p>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {CONTRIBUTE_PILLS.map((pill) => (
                  <div
                    key={pill.title}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-3.5"
                  >
                    <strong className="block text-[0.86rem] font-bold text-[#0b1120]">
                      {pill.title}
                    </strong>
                    <span className="text-[0.84rem] text-slate-500">{pill.subtitle}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-slate-200 bg-white p-7 shadow-[0_12px_30px_-12px_rgba(11,17,32,0.12)]">
              <span className="inline-block font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-blue-700">
                CANDIDATE INTAKE
              </span>
              <h3 className="mt-2 mb-2.5 text-[1.3rem] font-bold text-[#0b1120]">
                Register Your Interest
              </h3>
              <p className="mb-5 text-[0.93rem] text-slate-600">
                Share your background, skills, language proficiency, and daily availability via our
                registration form.
              </p>
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#0b1120] px-5 py-3.5 text-[0.96rem] font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Open Registration Form →
              </a>
              <p className="mt-4 text-center text-[0.82rem] text-slate-500">
                Profiles are reviewed on a rolling basis as relevant AI projects open.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0b1120] pt-12 pb-8 text-slate-300">
        <div className="mx-auto flex w-[min(1160px,calc(100%-2.5rem))] flex-col items-start justify-between gap-8 border-b border-white/12 pb-8 md:flex-row">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <BrandMark size={28} variant="dark" />
              <span className="text-[1.05rem] font-extrabold tracking-[-0.02em] text-white">
                Zevranta Technologies
              </span>
            </div>
            <p className="mt-3 max-w-[42ch] text-[0.88rem] text-slate-400">
              Human-in-the-loop AI evaluation, data annotation, multimodal assessment, and research
              operations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[0.9rem]">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Join Network
            </a>
          </div>
        </div>

        <div className="mx-auto flex w-[min(1160px,calc(100%-2.5rem))] flex-wrap justify-between gap-4 pt-5 text-[0.82rem] text-slate-500">
          <span>© 2026 Zevranta Technologies. All rights reserved.</span>
          <span>AI Data Evaluation, Annotation &amp; Research Operations</span>
        </div>
      </footer>
    </>
  );
}
