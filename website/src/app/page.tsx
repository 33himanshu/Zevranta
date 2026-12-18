import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { BrandMark } from '@/components/BrandMark';
import { FaqSection } from '@/components/FaqSection';
import { HeroLiveEngine } from '@/components/HeroLiveEngine';
import { ReadinessCheck } from '@/components/ReadinessCheck';
import { SiteHeader } from '@/components/SiteHeader';
import { WorkstreamExplorer } from '@/components/WorkstreamExplorer';
import { FORM_URL, MARQUEE_ITEMS, NAV_LINKS, WORKFLOW_STEPS } from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        {/* Luminous Hero with Live Animated Simulation */}
        <section className="aurora-canvas relative overflow-hidden border-b border-white/10 py-14 sm:py-20 lg:py-24">
          <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />

          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1 text-[0.76rem] font-medium text-blue-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>AI Data Evaluation &amp; Workforce Operations</span>
              </div>

              <h1 className="mt-5 text-balance break-words text-[clamp(2rem,4.4vw,3.55rem)] font-semibold leading-[1.06] tracking-tighter text-zinc-50">
                Human judgment for modern{' '}
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                  AI systems
                </span>
                .
              </h1>

              <p className="mt-5 max-w-[54ch] text-pretty text-[1.02rem] leading-relaxed text-zinc-300 sm:text-[1.08rem]">
                Zevranta Technologies recruits, screens, and trains contributor teams for model
                evaluation, RLHF &amp; SFT datasets, speech transcription, visual grading, and
                software QA.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3 text-[0.92rem] font-semibold text-white whitespace-nowrap shadow-[0_10px_30px_-10px_rgba(37,99,235,0.6)] transition-all hover:from-blue-500 hover:to-blue-400 active:scale-[0.98]"
                >
                  <span>Apply as Contributor</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-[0.92rem] font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span>See live workflows</span>
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
                <div className="sm:pr-6">
                  <dt className="font-mono text-[0.88rem] font-medium text-zinc-100">
                    7 Core Domains
                  </dt>
                  <dd className="mt-1 text-[0.82rem] text-zinc-400">
                    RLHF, eval, audio, vision &amp; code
                  </dd>
                </div>
                <div className="sm:px-6">
                  <dt className="font-mono text-[0.88rem] font-medium text-zinc-100">
                    8+ Languages
                  </dt>
                  <dd className="mt-1 text-[0.82rem] text-zinc-400">
                    English, Hindi &amp; regional ASR
                  </dd>
                </div>
                <div className="sm:pl-6">
                  <dt className="font-mono text-[0.88rem] font-medium text-zinc-100">
                    Direct Ownership
                  </dt>
                  <dd className="mt-1 text-[0.82rem] text-zinc-400">
                    Independent ID &amp; bank payouts
                  </dd>
                </div>
              </dl>
            </div>

            <HeroLiveEngine />
          </div>
        </section>

        {/* Continuous Motion Capability Strip */}
        <div className="overflow-hidden border-b border-white/10 bg-[#0A0C12] py-4">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
              <div key={`${label}-${idx}`} className="inline-flex items-center gap-8">
                <span className="text-[0.86rem] font-medium tracking-wide text-zinc-300">
                  {label}
                </span>
                <span className="h-1 w-1 rounded-full bg-blue-400/70" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Workstreams + Motion Bento + Spotlight Grid */}
        <section className="py-16 sm:py-24" id="capabilities">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-[60ch]">
              <h2 className="text-balance break-words text-[clamp(1.65rem,3.2vw,2.45rem)] font-semibold leading-[1.1] tracking-tighter text-zinc-50">
                What our contributor teams deliver.
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-zinc-400">
                Click through active tracks below to inspect real task prompts, rubric checks,
                speech coverage, and quality calibration loops.
              </p>
            </div>

            <WorkstreamExplorer />
          </div>
        </section>

        {/* Operations / Photographic Split */}
        <section
          className="border-t border-white/10 bg-gradient-to-b from-[#0A0C12] to-[#07080D] py-16 sm:py-24"
          id="operations"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-8">
            <div className="group relative overflow-hidden rounded-3xl border border-white/12 bg-zinc-950 shadow-[0_28px_80px_-24px_rgba(16,185,129,0.2)]">
              <Image
                src="/images/workflow-desk.jpg"
                alt="Contributor reviewing AI evaluation tasks on a laptop at an oak desk"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="flex items-center justify-between border-t border-white/10 bg-[#0E1118]/95 px-5 py-3.5 text-[0.82rem]">
                <span className="text-zinc-200">Independent accounts · Direct payouts</span>
                <span className="font-mono text-[0.72rem] text-emerald-300">SOP Verified</span>
              </div>
            </div>

            <div>
              <h2 className="text-balance break-words text-[clamp(1.65rem,3.2vw,2.4rem)] font-semibold leading-[1.1] tracking-tighter text-zinc-50">
                Straightforward onboarding from screening to project readiness.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-zinc-400">
                We screen candidates carefully, share authorized partner platform links, and guide
                applicants through qualification requirements. Contributors manage their own
                accounts, ID verification, and direct payouts.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-7 sm:grid-cols-2">
                {WORKFLOW_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-white/10 bg-[#0E1118]/80 p-4 transition-colors hover:border-blue-400/35"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[0.78rem] text-emerald-400">{item.step}</span>
                      <h3 className="text-[0.95rem] font-semibold text-zinc-100">{item.title}</h3>
                    </div>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Readiness Check & FAQ */}
        <section className="border-t border-white/10 py-16 sm:py-24" id="faq">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
            <div>
              <h2 className="text-balance break-words text-[clamp(1.65rem,3.2vw,2.35rem)] font-semibold leading-[1.12] tracking-tighter text-zinc-50">
                Check your readiness and browse common questions.
              </h2>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-zinc-400">
                Verify your equipment, ID, and account eligibility interactively, or read quick
                answers before applying.
              </p>

              <ReadinessCheck />
            </div>

            <FaqSection />
          </div>
        </section>

        {/* Luminous Closing CTA */}
        <section className="border-t border-white/10 py-16 sm:py-20" id="apply">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#10172A] via-[#0D111C] to-[#0A1816] p-8 shadow-[0_24px_80px_-24px_rgba(37,99,235,0.28)] sm:p-12">
              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-[54ch]">
                  <h2 className="text-balance text-[clamp(1.65rem,3vw,2.2rem)] font-semibold leading-[1.15] tracking-tighter text-zinc-50">
                    Ready to join the contributor network?
                  </h2>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-zinc-300">
                    Complete the 3-minute candidate registration form with your skills, language
                    fluency, and daily availability.
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
                  <a
                    href={FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-50 px-6 py-3.5 text-[0.94rem] font-semibold text-zinc-950 whitespace-nowrap transition-all hover:bg-white active:scale-[0.98]"
                  >
                    <span>Open Registration Form</span>
                    <ArrowUpRight size={17} weight="regular" aria-hidden="true" />
                  </a>
                  <span className="text-[0.82rem] text-zinc-300">
                    Free registration · Optional PDF resume ·{' '}
                    <Link href="/policy" className="underline underline-offset-4 hover:text-white">
                      Operations policy
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark size={24} />
            <span className="text-[0.92rem] font-medium text-zinc-200">
              Zevranta Technologies
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[0.86rem]">
            {NAV_LINKS.map((link) =>
              link.href.startsWith('/') ? (
                <Link key={link.href} href={link.href} className="hover:text-zinc-100">
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href} className="hover:text-zinc-100">
                  {link.label}
                </a>
              )
            )}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-100"
            >
              Join Network
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/[0.08] px-4 pt-5 text-[0.82rem] text-zinc-400 sm:px-6 lg:px-8">
          <span>© 2026 Zevranta Technologies.</span>
          <span>AI Data Evaluation, Annotation &amp; Quality Assurance</span>
        </div>
      </footer>
    </>
  );
}
