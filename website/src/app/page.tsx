import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from '@phosphor-icons/react/dist/ssr';
import { BrandMark } from '@/components/BrandMark';
import { HeroOverlapBadge } from '@/components/HeroOverlapBadge';
import { SearchableFaq } from '@/components/SearchableFaq';
import { SiteHeader } from '@/components/SiteHeader';
import { WorkstreamShowcase } from '@/components/WorkstreamShowcase';
import { ELIGIBILITY_LIST, FORM_URL, NAV_LINKS, WORKFLOW_STEPS } from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        {/* Asymmetric Split-Screen Hero */}
        <section className="studio-ambient relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden py-14 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:px-8">
            <div>
              <h1 className="text-balance text-[clamp(2.35rem,4.7vw,3.75rem)] font-semibold leading-[1.04] tracking-tighter text-zinc-50">
                Human judgment for modern AI teams.
              </h1>

              <p className="mt-5 max-w-[54ch] text-pretty text-[1.02rem] leading-relaxed text-zinc-400 sm:text-[1.1rem]">
                Zevranta Technologies recruits, screens, and coordinates contributor teams across
                model evaluation, RLHF datasets, multimodal labelling, speech transcription, and
                software QA.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-100 px-5 py-3 text-[0.92rem] font-semibold text-zinc-950 whitespace-nowrap transition-all duration-200 hover:bg-zinc-200 active:scale-[0.98] active:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34A87A]"
                >
                  <span>Apply as contributor</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-[#34A87A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34A87A]"
                >
                  <span>Explore capabilities</span>
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
                <div className="sm:pr-6">
                  <dt className="font-mono text-[0.88rem] font-medium tabular-nums text-zinc-100">
                    07 operational lines
                  </dt>
                  <dd className="mt-1 text-[0.82rem] text-zinc-400">
                    RLHF, eval, speech, vision &amp; code
                  </dd>
                </div>
                <div className="sm:px-6">
                  <dt className="font-mono text-[0.88rem] font-medium tabular-nums text-zinc-100">
                    8+ Indian &amp; global languages
                  </dt>
                  <dd className="mt-1 text-[0.82rem] text-zinc-400">
                    English, Hindi, Tamil, Bengali &amp; ASR
                  </dd>
                </div>
                <div className="sm:pl-6">
                  <dt className="font-mono text-[0.88rem] font-medium tabular-nums text-zinc-100">
                    100% account ownership
                  </dt>
                  <dd className="mt-1 text-[0.82rem] text-zinc-400">
                    Independent ID &amp; payout verification
                  </dd>
                </div>
              </dl>
            </div>

            {/* Offset Layered Visual + Overlapping Motion Widget */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111114] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_80px_-24px_rgba(0,0,0,0.92)]">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="Smoked obsidian glass planes and brushed aluminum representing structured AI evaluation workflows"
                  width={1408}
                  height={768}
                  priority
                  className="aspect-[16/10] w-full object-cover object-center sm:aspect-[4/3] lg:aspect-[16/11]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09090B]/90 to-transparent"
                />
              </div>

              <HeroOverlapBadge />
            </div>
          </div>
        </section>

        {/* Interactive Capabilities & Asymmetric Motion Bento */}
        <section className="border-t border-white/10 py-20 sm:py-28" id="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-[62ch]">
              <h2 className="text-balance text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-[1.08] tracking-tighter text-zinc-50">
                Built around real evaluation workstreams.
              </h2>
              <p className="mt-3.5 text-pretty text-[0.98rem] leading-relaxed text-zinc-400">
                Switch between active tracks below to inspect task criteria, deliverables, and how
                batches stay calibrated.
              </p>
            </div>

            <WorkstreamShowcase />
          </div>
        </section>

        {/* 2-Column Photographic Operations Section */}
        <section className="border-t border-white/10 bg-[#0C0C0F] py-20 sm:py-28" id="operations">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
            <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <Image
                src="/images/workflow-desk.jpg"
                alt="Contributor reviewing AI model evaluation work on a laptop at a quiet oak desk"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-balance text-[clamp(1.8rem,3.2vw,2.45rem)] font-semibold leading-[1.08] tracking-tighter text-zinc-50">
                Transparent onboarding and independent verification.
              </h2>
              <p className="mt-4 max-w-[62ch] text-pretty text-[0.98rem] leading-relaxed text-zinc-400">
                We screen applicants carefully, distribute authorized partner platform links, and
                explain assessment guidelines before you begin.
              </p>
              <p className="mt-3 max-w-[62ch] text-pretty text-[0.95rem] leading-relaxed text-zinc-400">
                Every contributor maintains full ownership of their personal account, completes ID
                and bank verification directly, and keeps direct access to earned payouts.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-2">
                {WORKFLOW_STEPS.map((step) => (
                  <div key={step.num}>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[0.76rem] tabular-nums text-[#34A87A]">
                        {step.num}
                      </span>
                      <h3 className="text-[0.95rem] font-semibold text-zinc-100">{step.title}</h3>
                    </div>
                    <p className="mt-1.5 text-[0.86rem] leading-relaxed text-zinc-400">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Side-by-Side Searchable Questions & Minimum Eligibility */}
        <section className="border-t border-white/10 py-20 sm:py-28" id="faq">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <h2 className="text-balance text-[clamp(1.8rem,3.2vw,2.45rem)] font-semibold leading-[1.08] tracking-tighter text-zinc-50">
                  Questions before you register.
                </h2>
                <p className="mt-3 max-w-[58ch] text-pretty text-[0.96rem] leading-relaxed text-zinc-400">
                  Clear answers on account ownership, zero fees, required hardware, and how
                  coordinators review new profiles.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111114] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <p className="text-[0.84rem] font-semibold text-zinc-200">
                  Baseline eligibility checklist
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ELIGIBILITY_LIST.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-[0.82rem] leading-snug text-zinc-400"
                    >
                      <Check
                        size={14}
                        weight="regular"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[#34A87A]"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <SearchableFaq />
          </div>
        </section>

        {/* Closing Application Callout */}
        <section className="border-t border-white/10 py-20 sm:py-24" id="apply">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 rounded-[2rem] border border-white/10 bg-[#111114] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-[56ch]">
                <h2 className="text-balance text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-[1.1] tracking-tighter text-zinc-50">
                  Ready to join our contributor network?
                </h2>
                <p className="mt-3 text-pretty text-[0.96rem] leading-relaxed text-zinc-400">
                  Registration takes around 3 minutes. Share your background, languages, daily
                  hours, and an optional PDF resume—we review profiles as active cohorts open.
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2.5 lg:items-end">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-100 px-6 py-3.5 text-[0.94rem] font-semibold text-zinc-950 whitespace-nowrap transition-all duration-200 hover:bg-zinc-200 active:scale-[0.98] active:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34A87A]"
                >
                  <span>Open Registration Form</span>
                  <ArrowUpRight size={17} weight="regular" aria-hidden="true" />
                </a>
                <span className="text-[0.8rem] text-zinc-500">
                  Free registration · Read our{' '}
                  <Link
                    href="/policy"
                    className="text-zinc-300 underline decoration-white/25 underline-offset-4 hover:text-white"
                  >
                    operations policy
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 text-zinc-500">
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
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-zinc-200"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-zinc-200"
                >
                  {link.label}
                </a>
              )
            )}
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

        <div className="mx-auto mt-6 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/[0.06] px-4 pt-5 text-[0.8rem] text-zinc-500 sm:px-6 lg:px-8">
          <span>© 2026 Zevranta Technologies.</span>
          <span>AI Data Evaluation, Annotation &amp; Quality Assurance</span>
        </div>
      </footer>
    </>
  );
}
