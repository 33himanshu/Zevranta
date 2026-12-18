import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { AudienceSection } from '@/components/AudienceSection';
import { BrandMark } from '@/components/BrandMark';
import { FaqSection } from '@/components/FaqSection';
import { HeroWorkbench } from '@/components/HeroWorkbench';
import { ReadinessCheck } from '@/components/ReadinessCheck';
import { SiteHeader } from '@/components/SiteHeader';
import { SpecializationGrid } from '@/components/SpecializationGrid';
import { FORM_URL, MARQUEE_ITEMS, NAV_LINKS, ONBOARDING_STEPS } from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        {/* Bright Split Hero + Interactive Dark Evaluation Workbench (Outlier / Surge / Ethara Pattern) */}
        <section className="hero-surface relative overflow-hidden border-b border-slate-200 py-14 sm:py-20 lg:py-24">
          <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0" />

          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.04fr] lg:gap-14 lg:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[0.76rem] font-semibold text-blue-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>India AI Workforce &amp; Evaluation Network</span>
              </div>

              <h1 className="mt-5 text-balance break-words text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-slate-950">
                Where skilled contributors{' '}
                <span className="text-blue-600">evaluate and train</span> modern AI.
              </h1>

              <p className="mt-5 max-w-[54ch] text-pretty text-[1.04rem] leading-relaxed text-slate-600 sm:text-[1.1rem]">
                Zevranta Technologies recruits, screens, and prepares remote contributors across
                India for model evaluation, RLHF datasets, multilingual audio transcription, visual
                review, and software QA.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-[0.94rem] font-semibold text-white whitespace-nowrap shadow-[0_8px_24px_-8px_rgba(37,99,235,0.55)] transition-all hover:bg-blue-700 active:scale-[0.98]"
                >
                  <span>Apply as Contributor</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
                <a
                  href="#domains"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-3 text-[0.92rem] font-semibold text-slate-800 transition-colors hover:border-slate-950 hover:text-slate-950"
                >
                  <span>Explore Specializations</span>
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </a>
              </div>

              <dl className="mt-11 grid grid-cols-1 gap-5 border-t border-slate-200 pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-slate-200">
                <div className="sm:pr-6">
                  <dt className="text-[0.94rem] font-bold text-slate-950">Zero Upfront Fees</dt>
                  <dd className="mt-1 text-[0.82rem] text-slate-500">
                    Free screening &amp; onboarding support
                  </dd>
                </div>
                <div className="sm:px-6">
                  <dt className="text-[0.94rem] font-bold text-slate-950">Direct Ownership</dt>
                  <dd className="mt-1 text-[0.82rem] text-slate-500">
                    Independent ID &amp; bank payouts
                  </dd>
                </div>
                <div className="sm:pl-6">
                  <dt className="text-[0.94rem] font-bold text-slate-950">8+ Languages</dt>
                  <dd className="mt-1 text-[0.82rem] text-slate-500">
                    English, Hindi &amp; Indic ASR tracks
                  </dd>
                </div>
              </dl>
            </div>

            <HeroWorkbench />
          </div>
        </section>

        {/* Continuous Specialization Marquee */}
        <div className="overflow-hidden border-b border-slate-200 bg-slate-50 py-3.5">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span className="text-[0.84rem] font-semibold text-slate-700">{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500/60" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* Dual-Audience Value Switcher (Contributors vs AI Partners) */}
        <section className="py-16 sm:py-24" id="audience">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AudienceSection />
          </div>
        </section>

        {/* 6 Specialization Cards */}
        <section className="border-y border-slate-200 bg-slate-50/80 py-16 sm:py-24" id="domains">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-[60ch]">
              <span className="font-mono text-[0.76rem] font-semibold tracking-wider text-blue-600 uppercase">
                Domains &amp; Tracks
              </span>
              <h2 className="mt-2 text-balance break-words text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-slate-950">
                Choose the workstream that fits your background.
              </h2>
              <p className="mt-3 text-[1rem] leading-relaxed text-slate-600">
                From fluent Hindi and English language grading to software debugging and multimodal
                checks.
              </p>
            </div>

            <SpecializationGrid />
          </div>
        </section>

        {/* Onboarding Journey + Documentary Desk Photo */}
        <section className="py-16 sm:py-24" id="onboarding">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8">
            <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.22)]">
              <Image
                src="/images/workflow-desk.jpg"
                alt="Contributor reviewing AI evaluation work on a laptop at a desk"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="flex items-center justify-between bg-slate-950 px-5 py-3.5 text-[0.82rem] text-slate-200">
                <span>Remote India Cohorts · Rolling Intake</span>
                <span className="font-mono text-[0.74rem] text-emerald-400">SOP-Verified Flow</span>
              </div>
            </div>

            <div>
              <span className="font-mono text-[0.76rem] font-semibold tracking-wider text-blue-600 uppercase">
                How Onboarding Works
              </span>
              <h2 className="mt-2 text-balance break-words text-[clamp(1.75rem,3.2vw,2.4rem)] font-bold leading-[1.12] tracking-tight text-slate-950">
                From registration to project readiness in four clear steps.
              </h2>
              <p className="mt-3.5 text-[0.98rem] leading-relaxed text-slate-600">
                We screen profiles against active partner openings, share official referral links,
                and walk shortlisted applicants through independent ID and assessment steps.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ONBOARDING_STEPS.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-blue-300 hover:bg-white"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[0.78rem] font-semibold text-blue-600">
                        {item.num}
                      </span>
                      <h3 className="text-[0.95rem] font-semibold text-slate-950">{item.title}</h3>
                    </div>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Eligibility & FAQ */}
        <section className="border-t border-slate-200 bg-slate-50/80 py-16 sm:py-24" id="faq">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
            <div>
              <span className="font-mono text-[0.76rem] font-semibold tracking-wider text-blue-600 uppercase">
                Before You Apply
              </span>
              <h2 className="mt-2 text-balance break-words text-[clamp(1.75rem,3.2vw,2.35rem)] font-bold leading-[1.12] tracking-tight text-slate-950">
                Check your readiness and common questions.
              </h2>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-slate-600">
                Verify your equipment, ID, and personal bank account status below, then review key
                details about how Zevranta operates.
              </p>

              <ReadinessCheck />
            </div>

            <FaqSection />
          </div>
        </section>

        {/* High-Contrast Dark Finale Band */}
        <section className="bg-[#0B1120] py-16 text-white sm:py-20" id="apply">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-[56ch]">
              <h2 className="text-balance text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-tight text-white">
                Ready to join the Zevranta contributor network?
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-300">
                Submit your profile in around 3 minutes. Shortlisted candidates are contacted on
                WhatsApp or email as new AI evaluation and annotation cohorts open.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-2.5 lg:items-end">
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-slate-950 whitespace-nowrap transition-all hover:bg-blue-50 active:scale-[0.98]"
              >
                <span>Open Registration Form</span>
                <ArrowUpRight size={17} weight="regular" aria-hidden="true" />
              </a>
              <span className="text-[0.82rem] text-slate-400">
                Free registration · Optional PDF resume ·{' '}
                <Link href="/policy" className="text-slate-200 underline underline-offset-4 hover:text-white">
                  Operations policy
                </Link>
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0B1120] py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark size={24} variant="dark" />
            <span className="text-[0.92rem] font-semibold text-white">Zevranta Technologies</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[0.86rem]">
            {NAV_LINKS.map((link) =>
              link.href.startsWith('/') ? (
                <Link key={link.href} href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              )
            )}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Join Network
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/10 px-4 pt-5 text-[0.82rem] text-slate-400 sm:px-6 lg:px-8">
          <span>© 2026 Zevranta Technologies.</span>
          <span>AI Data Evaluation, Annotation &amp; Quality Assurance</span>
        </div>
      </footer>
    </>
  );
}
