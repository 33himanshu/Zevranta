import { BrandMark } from '@/components/BrandMark';
import { PracticeList } from '@/components/PracticeList';
import { SiteHeader } from '@/components/SiteHeader';
import { WorkstreamPreview } from '@/components/WorkstreamPreview';
import {
  CONTRIBUTOR_CHECKS,
  EXPANSION_COLUMNS,
  FORM_URL,
  NAV_LINKS,
  PROCESS_STAGES,
} from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="border-b border-[#E5E2DC] py-16 sm:py-22">
          <div className="mx-auto grid w-[min(1140px,calc(100%-2.5rem))] grid-cols-1 items-start gap-12 lg:grid-cols-[1.12fr_0.92fr] lg:gap-14">
            <div>
              <p className="text-[0.82rem] font-semibold tracking-wide text-[#575B62]">
                Zevranta Technologies · AI Data &amp; Evaluation Workforce
              </p>

              <h1 className="mt-4 text-[clamp(2.2rem,4.2vw,3.35rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[#141518]">
                Human teams for AI evaluation, annotation, and quality assurance.
              </h1>

              <p className="mt-5 max-w-[54ch] text-[1.05rem] leading-relaxed text-[#575B62]">
                We recruit, screen, and support contributors working across model grading, RLHF &amp;
                SFT datasets, image and audio review, and software QA—helping AI teams get clean,
                consistent human judgment without operational overhead.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-[#141518] px-5 py-3 text-[0.94rem] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
                >
                  Join Contributor Network →
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-md border border-[#DCD8CF] bg-white px-5 py-3 text-[0.94rem] font-semibold text-[#141518] whitespace-nowrap transition-colors hover:border-[#141518]"
                >
                  See What We Do
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E5E2DC] pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E5E2DC]">
                <div className="sm:pr-6">
                  <dt className="text-[0.92rem] font-semibold text-[#141518]">7 Work Areas</dt>
                  <dd className="mt-1 text-[0.84rem] text-[#575B62]">
                    RLHF, eval, audio, vision &amp; code
                  </dd>
                </div>
                <div className="sm:px-6">
                  <dt className="text-[0.92rem] font-semibold text-[#141518]">Multilingual</dt>
                  <dd className="mt-1 text-[0.84rem] text-[#575B62]">
                    English, Hindi &amp; regional languages
                  </dd>
                </div>
                <div className="sm:pl-6">
                  <dt className="text-[0.92rem] font-semibold text-[#141518]">Guided Onboarding</dt>
                  <dd className="mt-1 text-[0.84rem] text-[#575B62]">
                    Clear SOPs &amp; qualification prep
                  </dd>
                </div>
              </dl>
            </div>

            <WorkstreamPreview />
          </div>
        </section>

        {/* What We Do */}
        <PracticeList />

        {/* How It Works */}
        <section className="border-y border-[#E5E2DC] bg-[#F2EFE9] py-20 sm:py-24" id="process">
          <div className="mx-auto w-[min(1140px,calc(100%-2.5rem))]">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-[0.82rem] font-semibold tracking-wide text-[#1D4ED8] uppercase">
                  How it works
                </p>
                <h2 className="mt-2.5 max-w-[24ch] text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#141518]">
                  A practical workflow from screening to steady delivery.
                </h2>
              </div>
              <p className="max-w-[46ch] text-[0.96rem] leading-relaxed text-[#575B62]">
                Contributors keep full ownership of their platform accounts and identity checks while
                we help them navigate requirements and quality standards.
              </p>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#DFDBD2] bg-[#DFDBD2] md:grid-cols-2 lg:grid-cols-3">
              {PROCESS_STAGES.map((stage) => (
                <div key={stage.step} className="bg-[#FAF9F6] p-7">
                  <span className="font-mono text-[0.76rem] font-medium text-[#1D4ED8]">
                    {stage.step}
                  </span>
                  <h3 className="mt-2 text-[1.04rem] font-semibold text-[#141518]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-[#575B62]">{stage.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section className="py-20 sm:py-24" id="focus">
          <div className="mx-auto w-[min(1140px,calc(100%-2.5rem))]">
            <div className="max-w-[60ch]">
              <p className="text-[0.82rem] font-semibold tracking-wide text-[#1D4ED8] uppercase">
                Where we&apos;re headed
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#141518]">
                Building reliable capacity step by step.
              </h2>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-[#575B62]">
                We&apos;re starting with focused platform contributor groups and expanding into
                regional languages and specialized engineering reviews.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 divide-y divide-[#E5E2DC] border-t border-[#E5E2DC] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {EXPANSION_COLUMNS.map((col, idx) => (
                <div
                  key={col.stage}
                  className={`py-8 lg:py-2 ${
                    idx === 0 ? 'lg:pr-8' : idx === 1 ? 'lg:px-8' : 'lg:pl-8'
                  }`}
                >
                  <span className="font-mono text-[0.76rem] font-medium text-[#6A6E75]">
                    {col.stage}
                  </span>
                  <h3 className="mt-2 text-[1.12rem] font-semibold text-[#141518]">
                    {col.title}
                  </h3>
                  <ul className="mt-4 grid gap-3 text-[0.92rem] leading-relaxed text-[#575B62]">
                    {col.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-[#9CA0A8]">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contributor Registration */}
        <section className="pb-20 sm:pb-24" id="apply">
          <div className="mx-auto w-[min(1140px,calc(100%-2.5rem))]">
            <div className="grid grid-cols-1 gap-10 rounded-2xl bg-[#141518] p-8 text-[#FAF9F6] sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-[0.82rem] font-semibold tracking-wide text-[#93C5FD] uppercase">
                  Work with us
                </p>
                <h2 className="mt-2.5 text-[clamp(1.7rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.025em] text-white">
                  Interested in joining our contributor network?
                </h2>
                <p className="mt-3.5 max-w-[50ch] text-[0.96rem] leading-relaxed text-[#B6BAC2]">
                  If you&apos;re careful with instructions and comfortable reviewing text, audio,
                  images, or code from home, fill out our quick registration form.
                </p>

                <dl className="mt-7 divide-y divide-white/12 border-t border-white/12">
                  {CONTRIBUTOR_CHECKS.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col justify-between gap-1 py-3 text-[0.9rem] sm:flex-row sm:items-baseline"
                    >
                      <dt className="font-medium text-[#9CA0A8]">{item.label}</dt>
                      <dd className="font-medium text-white">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-xl border border-white/14 bg-[#1D1F24] p-7">
                <h3 className="text-[1.22rem] font-semibold text-white">
                  Candidate Registration Form
                </h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-[#B6BAC2]">
                  Share your city, languages, skills, daily hours, and an optional PDF resume.
                  Shortlisted profiles are contacted on WhatsApp or email as projects open.
                </p>
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-white px-5 py-3 text-[0.94rem] font-semibold text-[#141518] transition-colors hover:bg-[#DBEAFE]"
                >
                  Open Registration Form →
                </a>
                <p className="mt-3.5 text-center text-[0.8rem] text-[#8D929A]">
                  No fees required. Applications are reviewed on a rolling basis.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E2DC] bg-[#FAF9F6] py-10 text-[#575B62]">
        <div className="mx-auto flex w-[min(1140px,calc(100%-2.5rem))] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark size={24} variant="light" />
            <span className="text-[0.94rem] font-semibold text-[#141518]">
              Zevranta Technologies
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[0.88rem]">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#141518]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#141518]"
            >
              Apply
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 flex w-[min(1140px,calc(100%-2.5rem))] flex-wrap justify-between gap-3 border-t border-[#EAE7E0] pt-5 text-[0.8rem] text-[#7A7E85]">
          <span>© 2026 Zevranta Technologies.</span>
          <span>AI Data Evaluation, Annotation &amp; Quality Assurance</span>
        </div>
      </footer>
    </>
  );
}
