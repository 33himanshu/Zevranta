import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { AudienceSection } from '@/components/AudienceSection';
import { BrandMark } from '@/components/BrandMark';
import { FaqSection } from '@/components/FaqSection';
import { HeroWorkbench } from '@/components/HeroWorkbench';
import { ReadinessCheck } from '@/components/ReadinessCheck';
import { ScaleShowcase } from '@/components/ScaleShowcase';
import { SiteHeader } from '@/components/SiteHeader';
import { SpecializationGrid } from '@/components/SpecializationGrid';
import { FORM_URL, MARQUEE_ITEMS, NAV_LINKS, ONBOARDING_STEPS } from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" className="bg-black text-zinc-100">
        {/* Centered Pitch-Black Iridescent Hero (Scale AI Pattern) */}
        <section className="scale-hero-bg relative overflow-hidden border-b border-white/[0.07] pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
          <div aria-hidden="true" className="scale-grid-dots pointer-events-none absolute inset-0" />

          {/* Top-Left 3D Iridescent Glass Disc */}
          <div
            aria-hidden="true"
            className="animate-ring-a pointer-events-none absolute top-[10%] left-[2%] hidden h-[210px] w-[210px] mix-blend-screen opacity-90 select-none lg:block xl:left-[8%]"
          >
            <Image
              src="/images/hero-iridescent-disc.jpg"
              alt=""
              fill
              priority
              sizes="210px"
              className="object-contain"
            />
          </div>

          {/* Bottom-Left 3D Iridescent Glass Disc */}
          <div
            aria-hidden="true"
            className="animate-ring-b pointer-events-none absolute bottom-[2%] -left-[90px] hidden h-[300px] w-[300px] mix-blend-screen opacity-95 select-none sm:block md:left-[-40px] lg:left-[1%] lg:h-[340px] lg:w-[340px]"
          >
            <Image
              src="/images/hero-iridescent-disc.jpg"
              alt=""
              fill
              priority
              sizes="340px"
              className="-scale-x-100 object-contain"
            />
          </div>

          {/* Right 3D Iridescent Glass Disc */}
          <div
            aria-hidden="true"
            className="animate-ring-b pointer-events-none absolute top-[14%] right-[-100px] hidden h-[310px] w-[310px] mix-blend-screen opacity-95 select-none sm:block md:right-[-30px] lg:right-[4%] lg:h-[360px] lg:w-[360px]"
          >
            <Image
              src="/images/hero-iridescent-disc.jpg"
              alt=""
              fill
              priority
              sizes="360px"
              className="rotate-12 object-contain"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-balance text-[clamp(2.45rem,6vw,4.7rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              Power <span className="scale-gradient-text">Modern AI</span>
              <br />
              With Your Data
            </h1>

            <p className="mx-auto mt-6 max-w-[56ch] text-pretty text-[0.98rem] leading-relaxed text-zinc-400 sm:text-[1.06rem]">
              Zevranta Technologies recruits, screens, and trains remote contributor teams across
              India for model evaluation, RLHF datasets, multilingual speech ASR, visual review,
              and software QA.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="scale-btn-primary inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-[0.88rem] font-medium text-white whitespace-nowrap transition-all active:scale-[0.98]"
              >
                <span>Apply as Contributor</span>
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </a>
              <a
                href="#domains"
                className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-zinc-300 transition-colors hover:text-white"
              >
                <span>Explore Data Engine</span>
                <ArrowRight size={14} weight="regular" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-16 border-t border-white/[0.08] pt-7">
              <p className="text-[0.8rem] text-zinc-500">
                Built for <span className="text-zinc-300">Zero Upfront Fees</span>,{' '}
                <span className="text-zinc-300">Direct Account Ownership</span> &amp;{' '}
                <span className="text-zinc-300">8+ Indic &amp; Global Languages</span>
              </p>
            </div>
          </div>
        </section>

        {/* Continuous Subtle Marquee */}
        <div className="overflow-hidden border-b border-white/[0.07] bg-[#06050a] py-3.5">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span className="font-mono text-[0.76rem] font-medium tracking-wide text-zinc-400">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-violet-400/70" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* Scale Data Engine Showcase: Interactive Evaluation Workbench */}
        <section className="relative py-20 sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]"
          />
          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <span className="inline-flex rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[0.68rem] font-medium tracking-[0.12em] text-zinc-300 uppercase">
                Build AI
              </span>
              <h2 className="mt-4 text-balance text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white">
                Zevranta Data Engine
              </h2>
              <p className="mx-auto mt-3 max-w-[54ch] text-[0.98rem] text-zinc-400">
                For AI teams and skilled contributors, rubric-calibrated human feedback improves
                models by improving their data.
              </p>
            </div>

            <HeroWorkbench />
          </div>
        </section>

        {/* Scale Data Labeling & Generative AI Architecture Bento */}
        <section className="relative bg-black pb-20 sm:pb-28">
          <ScaleShowcase />
        </section>

        {/* Community of Innovators Domain Grid */}
        <section className="border-y border-white/[0.07] bg-[#050409] px-4 py-16 sm:px-6 sm:py-24 lg:px-8" id="domains">
          <SpecializationGrid />
        </section>

        {/* Dual-Audience Value Switcher */}
        <section className="py-20 sm:py-28" id="audience">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AudienceSection />
          </div>
        </section>

        {/* Onboarding Journey + Dark-Framed Documentary Photo */}
        <section className="border-t border-white/[0.07] bg-[#050409] py-20 sm:py-28" id="onboarding">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8">
            <div className="scale-panel group overflow-hidden rounded-2xl">
              <Image
                src="/images/workflow-desk.jpg"
                alt="Contributor reviewing AI evaluation work on a laptop at a desk"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover opacity-90 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
              />
              <div className="flex items-center justify-between border-t border-white/[0.08] bg-black/80 px-5 py-3.5 text-[0.8rem] text-zinc-300">
                <span>Remote India Cohorts · Rolling Intake</span>
                <span className="font-mono text-[0.72rem] text-violet-300">SOP-Verified Flow</span>
              </div>
            </div>

            <div>
              <span className="font-mono text-[0.72rem] font-medium tracking-[0.12em] text-violet-400 uppercase">
                How Onboarding Works
              </span>
              <h2 className="mt-2 text-balance break-words text-[clamp(1.75rem,3.2vw,2.45rem)] font-medium leading-[1.12] tracking-[-0.03em] text-white">
                From registration to project readiness in four clear steps.
              </h2>
              <p className="mt-3.5 text-[0.95rem] leading-relaxed text-zinc-400">
                We screen profiles against active partner openings, share official referral links,
                and walk shortlisted applicants through independent ID and assessment steps.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ONBOARDING_STEPS.map((item) => (
                  <div
                    key={item.num}
                    className="scale-panel rounded-xl p-4 transition-colors hover:border-violet-400/35"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[0.76rem] font-semibold text-violet-400">
                        {item.num}
                      </span>
                      <h3 className="text-[0.94rem] font-semibold text-white">{item.title}</h3>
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

        {/* Eligibility & FAQ */}
        <section className="border-t border-white/[0.07] bg-black py-20 sm:py-28" id="faq">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
            <div>
              <span className="font-mono text-[0.72rem] font-medium tracking-[0.12em] text-violet-400 uppercase">
                Before You Apply
              </span>
              <h2 className="mt-2 text-balance break-words text-[clamp(1.75rem,3.2vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.03em] text-white">
                Check your readiness and common questions.
              </h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-zinc-400">
                Verify your equipment, ID, and personal bank account status below, then review key
                details about how Zevranta operates.
              </p>

              <ReadinessCheck />
            </div>

            <FaqSection />
          </div>
        </section>

        {/* Glowing Void-Black Finale Band */}
        <section
          className="relative overflow-hidden border-t border-white/[0.08] bg-black py-20 sm:py-28"
          id="apply"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-600/18 via-violet-600/22 to-fuchsia-600/18 blur-[120px]"
          />

          <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-balance text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white">
              Ready to join the{' '}
              <span className="scale-gradient-text">Zevranta</span>
              {' '}network?
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-zinc-400">
              Submit your profile in around 3 minutes. Shortlisted candidates are contacted on
              WhatsApp or email as new AI evaluation and annotation cohorts open.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3">
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-[0.9rem] font-semibold text-black whitespace-nowrap transition-all hover:bg-zinc-200 active:scale-[0.98]"
              >
                <span>Open Registration Form</span>
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </a>
              <span className="text-[0.8rem] text-zinc-500">
                Free registration · Optional PDF resume ·{' '}
                <Link href="/policy" className="text-zinc-300 underline underline-offset-4 hover:text-white">
                  Operations policy
                </Link>
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-black py-10 text-zinc-500">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark size={24} variant="dark" />
            <span className="text-[0.94rem] font-semibold tracking-tight text-white">zevranta</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[0.84rem]">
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

        <div className="mx-auto mt-6 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/[0.07] px-4 pt-5 text-[0.8rem] text-zinc-500 sm:px-6 lg:px-8">
          <span>© 2026 Zevranta Technologies.</span>
          <span>AI Data Evaluation, Annotation &amp; Quality Assurance</span>
        </div>
      </footer>
    </>
  );
}
