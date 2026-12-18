import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { BrandMark } from '@/components/BrandMark';
import { FORM_URL } from '@/data/zevranta';

export const metadata: Metadata = {
  title: 'Contributor & Operations Policy — Zevranta Technologies',
  description:
    'Operational principles, account ownership rules, and data handling standards for Zevranta Technologies contributors.',
};

const POLICY_SECTIONS = [
  {
    num: '01',
    title: 'Scope of our operations',
    body: 'Zevranta Technologies recruits, screens, and supports skilled contributors participating in AI evaluation, data annotation, speech recording, multimodal review, and technical QA projects. Project access and qualification decisions remain subject to the respective platform requirements.',
  },
  {
    num: '02',
    title: 'Independent account & identity ownership',
    body: 'Contributors register independently using their own email address, mobile number, government-issued identification, tax information, and personal bank account. Staff never ask for passwords, OTPs, or third-party account sharing.',
  },
  {
    num: '03',
    title: 'Work integrity and confidentiality',
    body: 'All assessments and project tasks must be completed personally without automated bots, fabricated submissions, or unauthorized sharing of platform guidelines and client datasets.',
  },
  {
    num: '04',
    title: 'Zero registration fees & applicant data privacy',
    body: 'Registration is always free. Initial screening forms collect only basic contact, hardware, language, skill, and availability information—never banking passwords, Aadhaar/PAN numbers, or OTPs.',
  },
] as const;

export default function PolicyPage() {
  return (
    <div className="min-h-[100dvh] bg-[#09090B] text-zinc-100">
      <header className="border-b border-white/10 bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2.5 text-zinc-100">
            <BrandMark size={26} />
            <span className="text-[0.96rem] font-semibold tracking-tight">Zevranta</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <ArrowLeft size={15} weight="regular" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-[62ch]">
          <span className="font-mono text-[0.76rem] tracking-wide text-[#34A87A] uppercase">
            Operational standards
          </span>
          <h1 className="mt-3 text-balance text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-tighter text-zinc-50">
            Contributor onboarding and data handling policy.
          </h1>
          <p className="mt-4 text-pretty text-[1rem] leading-relaxed text-zinc-400">
            Key operating principles governing contributor recruitment, platform verification,
            account ownership, and privacy at Zevranta Technologies.
          </p>
        </div>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {POLICY_SECTIONS.map((sec) => (
            <section key={sec.num} className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[72px_1fr]">
              <span className="font-mono text-[0.82rem] tabular-nums text-zinc-500">
                {sec.num}
              </span>
              <div>
                <h2 className="text-[1.1rem] font-semibold tracking-tight text-zinc-100">
                  {sec.title}
                </h2>
                <p className="mt-2.5 max-w-[62ch] text-[0.94rem] leading-relaxed text-zinc-400">
                  {sec.body}
                </p>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft size={16} weight="regular" aria-hidden="true" />
            <span>Return to Zevranta home</span>
          </Link>

          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-[0.88rem] font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.98]"
          >
            <span>Open Registration Form</span>
            <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
          </a>
        </div>
      </main>
    </div>
  );
}
