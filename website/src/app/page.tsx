import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from '@phosphor-icons/react/dist/ssr';
import { BrandMark } from '@/components/BrandMark';
import { FaqSection } from '@/components/FaqSection';
import { SiteHeader } from '@/components/SiteHeader';
import { WorkstreamExplorer } from '@/components/WorkstreamExplorer';
import { ELIGIBILITY_LIST, FORM_URL, NAV_LINKS, WORKFLOW_STEPS } from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="hero-radial border-b border-white/10 py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:px-8">
            <div>
              <h1 className="text-balance break-words text-[clamp(1.85rem,4.2vw,3.4rem)] font-semibold leading-[1.06] tracking-tighter text-zinc-50">
                Human judgment for AI evaluation and data.
              </h1>

              <p className="mt-5 max-w-[54ch] text-pretty text-[1.02rem] leading-relaxed text-zinc-400 sm:text-[1.08rem]">
                Zevranta Technologies recruits, screens, and prepares contributors for model
                grading, RLHF &amp; SFT datasets, speech transcription, image review, and software
                QA.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-100 px-5 py-3 text-[0.92rem] font-semibold text-zinc-950 whitespace-nowrap transition-all hover:bg-zinc-200 active:scale-[0.98]"
                >
                  <span>Apply as Contributor</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-zinc-300 transition-colors hover:text-white"
                >
                  <span>Explore capabilities</span>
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

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.9)]">
              <Image
                src="/images/hero-studio.jpg"
                alt="Smoked glass and dark aluminum geometric planes representing Zevranta evaluation systems"
                width={1408}
                height={768}
                priority
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-white/10 bg-[#111114] px-5 py-3.5 text-[0.82rem]">
                <span className="text-zinc-300">Managed evaluation &amp; contributor network</span>
                <span className="font-mono text-[0.74rem] text-emerald-400">India Operations</span>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-16 sm:py-24" id="capabilities">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-[60ch]">
              <h2 className="text-balance text-[clamp(1.75rem,3.2vw,2.45rem)] font-semibold leading-[1.1] tracking-tighter text-zinc-50">
                What our contributor teams deliver.
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-zinc-400">
                Select a work track below to see real task workflows, rubric standards, and core
                capabilities across seven AI data lines.
              </p>
            </div>

            <WorkstreamExplorer />
          </div>
        </section>

        {/* Operations / How It Works */}
        <section className="border-t border-white/10 bg-[#0C0C0F] py-16 sm:py-24" id="operations">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl">
              <Image
                src="/images/workflow-desk.jpg"
                alt="Contributor reviewing AI evaluation tasks on a laptop at an oak desk"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-balance text-[clamp(1.75rem,3.2vw,2.4rem)] font-semibold leading-[1.1] tracking-tighter text-zinc-50">
                Straightforward onboarding from screening to project readiness.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-zinc-400">
                We screen candidates carefully, share authorized partner platform links, and guide
                applicants through qualification requirements. Contributors manage their own
                accounts, ID verification, and direct payouts.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-2">
                {WORKFLOW_STEPS.map((item) => (
                  <div key={item.step}>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[0.78rem] text-emerald-400">{item.step}</span>
                      <h3 className="text-[0.95rem] font-semibold text-zinc-100">{item.title}</h3>
                    </div>
                    <p className="mt-1.5 text-[0.86rem] leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ & Eligibility */}
        <section className="border-t border-white/10 py-16 sm:py-24" id="faq">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:px-8">
            <div>
              <h2 className="text-balance text-[clamp(1.75rem,3.2vw,2.35rem)] font-semibold leading-[1.12] tracking-tighter text-zinc-50">
                Requirements and common questions.
              </h2>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-zinc-400">
                Everything you need to know about eligibility, account ownership, and zero-fee
                onboarding before submitting the form.
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-[#111114] p-6">
                <h3 className="text-[0.92rem] font-semibold text-zinc-100">
                  Minimum Eligibility
                </h3>
                <ul className="mt-4 grid gap-3 text-[0.88rem] text-zinc-300">
                  {ELIGIBILITY_LIST.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        weight="regular"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-emerald-400"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <FaqSection />
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-white/10 py-16 sm:py-20" id="apply">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-[#111114] p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-[54ch]">
                <h2 className="text-balance text-[clamp(1.65rem,3vw,2.2rem)] font-semibold leading-[1.15] tracking-tighter text-zinc-50">
                  Ready to join the contributor network?
                </h2>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-zinc-400">
                  Complete the 3-minute candidate registration form with your skills, language
                  fluency, and daily availability.
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-100 px-6 py-3.5 text-[0.94rem] font-semibold text-zinc-950 whitespace-nowrap transition-all hover:bg-zinc-200 active:scale-[0.98]"
                >
                  <span>Open Registration Form</span>
                  <ArrowUpRight size={17} weight="regular" aria-hidden="true" />
                </a>
                <span className="text-[0.82rem] text-zinc-400">
                  Free registration · Optional PDF resume ·{' '}
                  <Link href="/policy" className="underline underline-offset-4 hover:text-white">
                    Operations policy
                  </Link>
                </span>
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
