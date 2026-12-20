import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react/dist/ssr';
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
    <div className="min-h-[100dvh] bg-black text-zinc-100">
      <header className="border-b border-white/[0.08] bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2.5 text-white">
            <BrandMark size={26} variant="dark" />
            <span className="text-[0.98rem] font-semibold tracking-tight">zevranta</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-zinc-400 hover:text-white"
          >
            <ArrowLeft size={15} weight="regular" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h1 className="text-balance text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
          Contributor onboarding and data policy
        </h1>
        <p className="mt-4 max-w-[56ch] text-[0.98rem] leading-relaxed text-zinc-400">
          Practical rules covering recruitment, personal verification, account ownership, and
          applicant privacy at Zevranta Technologies.
        </p>

        <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {POLICY_POINTS.map((item) => (
            <section key={item.num} className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[64px_1fr]">
              <span className="font-mono text-[0.82rem] font-semibold text-violet-400">
                {item.num}
              </span>
              <div>
                <h2 className="text-[1.06rem] font-semibold text-white">{item.title}</h2>
                <p className="mt-2 max-w-[62ch] text-[0.92rem] leading-relaxed text-zinc-400">
                  {item.body}
                </p>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-zinc-400 hover:text-white"
          >
            <ArrowLeft size={16} weight="regular" aria-hidden="true" />
            <span>Return to Zevranta home</span>
          </Link>

          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="scale-btn-primary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[0.86rem] font-medium text-white transition-all active:scale-[0.98]"
          >
            <span>Open Registration Form</span>
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </main>
    </div>
  );
}
