import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { BrandMark } from '@/components/BrandMark';
import { FORM_URL } from '@/data/zevranta';

export const metadata: Metadata = {
  title: 'Contributor Policy — Zevranta Technologies',
  description:
    'Operational principles, account ownership rules, and data privacy standards for Zevranta Technologies contributors.',
};

const POLICY_POINTS = [
  {
    num: '01',
    title: 'Scope of support',
    body: 'Zevranta Technologies recruits, screens, and prepares contributors for AI model evaluation, data annotation, speech recording, image review, and software QA. Project access and qualification decisions stay with each platform.',
  },
  {
    num: '02',
    title: 'Independent account ownership',
    body: 'Every contributor creates their own platform account with their personal email address and phone number, completes live ID checks themselves, and adds their own bank account for direct payouts.',
  },
  {
    num: '03',
    title: 'Work honesty and confidentiality',
    body: 'Assessments and project submissions must be completed personally without bots, false documents, account sharing, or sharing confidential client task guidelines outside the platform.',
  },
  {
    num: '04',
    title: 'Zero fees and screening privacy',
    body: 'Application and onboarding support are free. Initial screening collects contact, city, skills, language, hardware, and availability details only—never banking passwords, OTPs, or sensitive tax numbers.',
  },
] as const;

export default function PolicyPage() {
  return (
    <div className="min-h-[100dvh] bg-white text-slate-950">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2.5 text-slate-950">
            <BrandMark size={26} />
            <span className="text-[0.98rem] font-bold tracking-tight">Zevranta</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-slate-600 hover:text-slate-950"
          >
            <ArrowLeft size={15} weight="regular" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h1 className="text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-slate-950">
          Contributor onboarding and data policy
        </h1>
        <p className="mt-4 max-w-[56ch] text-[1rem] leading-relaxed text-slate-600">
          Practical rules covering recruitment, personal verification, account ownership, and
          applicant privacy at Zevranta Technologies.
        </p>

        <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
          {POLICY_POINTS.map((item) => (
            <section key={item.num} className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[64px_1fr]">
              <span className="font-mono text-[0.82rem] font-semibold text-blue-600">
                {item.num}
              </span>
              <div>
                <h2 className="text-[1.08rem] font-semibold text-slate-950">{item.title}</h2>
                <p className="mt-2 max-w-[62ch] text-[0.94rem] leading-relaxed text-slate-600">
                  {item.body}
                </p>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-slate-700 hover:text-slate-950"
          >
            <ArrowLeft size={16} weight="regular" aria-hidden="true" />
            <span>Return to Zevranta home</span>
          </Link>

          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-[0.88rem] font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98]"
          >
            <span>Open Registration Form</span>
            <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
          </a>
        </div>
      </main>
    </div>
  );
}
