import Image from 'next/image';
import { BrandMark } from '@/components/BrandMark';
import { FaqAccordion } from '@/components/FaqAccordion';
import { SiteHeader } from '@/components/SiteHeader';
import { WorkstreamShowcase } from '@/components/WorkstreamShowcase';
import {
  ALL_DOMAINS,
  ELIGIBILITY_LIST,
  FORM_URL,
  NAV_LINKS,
  WORKFLOW_STEPS,
} from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="studio-glow relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-20">
          <div className="mx-auto w-[min(1140px,calc(100%-2.5rem))]">
            <div className="max-w-[780px]">
              <h1 className="text-[clamp(2.4rem,5.4vw,4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-zinc-50">
                Human judgment for modern AI teams.
              </h1>

              <p className="mt-5 max-w-[58ch] text-[1.06rem] leading-relaxed text-zinc-400 sm:text-[1.14rem]">
                Zevranta Technologies builds and coordinates specialist contributor teams for model
                evaluation, RLHF datasets, multimodal labelling, speech transcription, and
                technical QA.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-zinc-50 px-5 py-3 text-[0.92rem] font-semibold text-zinc-950 whitespace-nowrap transition-colors hover:bg-zinc-200"
                >
                  Apply as contributor →
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/[0.03] px-5 py-3 text-[0.92rem] font-medium text-zinc-200 whitespace-nowrap transition-colors hover:border-white/30 hover:text-white"
                >
                  Explore capabilities
                </a>
              </div>
            </div>

            {/* Framed Studio Visual */}
            <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D11] shadow-[0_30px_90px_-30px_rgba(0,0,0,0.95)] sm:mt-14">
              <Image
                src="/images/hero-studio.jpg"
                alt="Layered dark studio architectural glass and brushed aluminum"
                width={1408}
                height={768}
                priority
                className="h-[240px] w-full object-cover object-center sm:h-[380px] lg:h-[440px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090B] to-transparent"
              />
            </div>
          </div>
        </section>

        {/* Interactive Workstreams */}
        <section className="border-t border-white/10 py-20 sm:py-28" id="services">
          <div className="mx-auto w-[min(1140px,calc(100%-2.5rem))]">
            <div className="mb-12 max-w-[64ch]">
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-50">
                Built around real evaluation workstreams.
              </h2>
              <p className="mt-3.5 text-[0.98rem] leading-relaxed text-zinc-400">
                Select a domain below to see what contributors work on and how quality is checked
                before submissions leave a batch.
              </p>
            </div>

            <WorkstreamShowcase />

            {/* Compact 7-domain index */}
            <div className="mt-16 border-t border-white/10 pt-10">
              <p className="mb-6 text-[0.84rem] font-medium text-zinc-500">
                Full scope across 7 operational areas
              </p>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
                {ALL_DOMAINS.map((domain) => (
                  <div key={domain.num} className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.76rem] text-zinc-600">{domain.num}</span>
                    <span className="text-[0.9rem] font-medium text-zinc-300">{domain.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Photographic Operations Section */}
        <section className="border-t border-white/10 bg-[#0C0C0F] py-20 sm:py-28" id="operations">
          <div className="mx-auto w-[min(1140px,calc(100%-2.5rem))]">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                <Image
                  src="/images/workflow-desk.jpg"
                  alt="Contributor reviewing AI model evaluation work on a laptop at a quiet desk"
                  width={1200}
                  height={800}
                  className="h-[300px] w-full object-cover sm:h-[390px]"
                />
              </div>

              <div>
                <h2 className="text-[clamp(1.75rem,3.2vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-50">
                  Straightforward onboarding and quality control.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-zinc-400">
                  We source qualified contributors, share authorized partner platform links, and
                  help applicants understand assessment guidelines cleanly.
                </p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-zinc-400">
                  Every contributor registers independently, completes genuine ID and payout setup
                  directly on the platform, and works on flexible remote batches.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-2">
                  {WORKFLOW_STEPS.map((step) => (
                    <div key={step.num}>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[0.76rem] text-blue-400">{step.num}</span>
                        <h3 className="text-[0.95rem] font-semibold text-zinc-100">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-[0.86rem] leading-relaxed text-zinc-400">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ & Eligibility */}
        <section className="border-t border-white/10 py-20 sm:py-28" id="faq">
          <div className="mx-auto grid w-[min(1140px,calc(100%-2.5rem))] grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-zinc-50">
                Before you apply.
              </h2>
              <p className="mt-3.5 max-w-[40ch] text-[0.96rem] leading-relaxed text-zinc-400">
                Plain answers on eligibility, account ownership, and how project matching works.
              </p>

              <div className="mt-8 rounded-xl border border-white/10 bg-[#111115] p-6">
                <h3 className="text-[0.9rem] font-semibold text-zinc-100">
                  Minimum requirements
                </h3>
                <ul className="mt-4 grid gap-3 text-[0.88rem] text-zinc-300">
                  {ELIGIBILITY_LIST.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-blue-400">
                        —
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-white/10 py-20 sm:py-24" id="apply">
          <div className="mx-auto w-[min(1140px,calc(100%-2.5rem))]">
            <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-[#111115] p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-[54ch]">
                <h2 className="text-[clamp(1.65rem,3vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-50">
                  Ready to join our contributor network?
                </h2>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-zinc-400">
                  Takes about 3 minutes. Share your skills, language fluency, and daily availability—our
                  team reviews submissions on a rolling basis.
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-zinc-50 px-6 py-3.5 text-[0.94rem] font-semibold text-zinc-950 whitespace-nowrap transition-colors hover:bg-zinc-200"
                >
                  Open Registration Form →
                </a>
                <span className="text-[0.8rem] text-zinc-500">
                  Zero fees · Optional PDF resume
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 text-zinc-500">
        <div className="mx-auto flex w-[min(1140px,calc(100%-2.5rem))] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark size={24} />
            <span className="text-[0.92rem] font-medium text-zinc-200">
              Zevranta Technologies
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[0.86rem]">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-zinc-200">
                {link.label}
              </a>
            ))}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-200"
            >
              Join network
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 flex w-[min(1140px,calc(100%-2.5rem))] flex-wrap justify-between gap-3 border-t border-white/[0.06] pt-5 text-[0.8rem] text-zinc-600">
          <span>© 2026 Zevranta Technologies.</span>
          <span>AI Data Evaluation, Annotation &amp; Quality Assurance</span>
        </div>
      </footer>
    </>
  );
}
