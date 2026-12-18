import type { Metadata } from 'next';
import Link from 'next/link';
import { FORM_URL } from '@/data/zevranta';

export const metadata: Metadata = {
  title: 'Contributor Policy — Zevranta Technologies',
  description:
    'How Zevranta Technologies handles applicant screening, independent account ownership, verification, and privacy.',
};

const POLICY_POINTS = [
  {
    title: 'Scope of support',
    body: 'Zevranta Technologies recruits, screens, and prepares contributors for AI model evaluation, data annotation, speech recording, image review, and software QA. Project access and qualification decisions stay with each platform.',
  },
  {
    title: 'Independent account ownership',
    body: 'Every contributor creates their own platform account with their personal email address and phone number, completes live ID checks themselves, and adds their own bank account for direct payouts.',
  },
  {
    title: 'Work honesty and confidentiality',
    body: 'Assessments and project submissions must be completed personally without bots, false documents, account sharing, or sharing confidential client task guidelines outside the platform.',
  },
  {
    title: 'Zero fees and screening privacy',
    body: 'Application and onboarding support are free. Initial screening collects contact, city, skills, language, hardware, and availability details only—never banking passwords, OTPs, or sensitive tax numbers.',
  },
] as const;

export default function PolicyPage() {
  return (
    <div className="min-h-[100dvh] bg-[#111110] text-[#F2EFE9]">
      <header className="border-b border-white/10 px-[clamp(1.25rem,4vw,5.5rem)] py-6">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="text-[1.2rem] font-semibold tracking-tight text-[#F2EFE9]">
            Zevranta
          </Link>
          <Link href="/" className="text-[0.92rem] text-[#ABA69D] hover:text-[#F2EFE9]">
            Back to home
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-4xl px-[clamp(1.25rem,4vw,5.5rem)] py-16 sm:py-24"
      >
        <h1 className="text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#F2EFE9]">
          Contributor onboarding and data policy
        </h1>
        <p className="mt-4 max-w-[54ch] text-[1.02rem] leading-relaxed text-[#ABA69D]">
          Practical rules covering recruitment, personal verification, account ownership, and
          applicant privacy at Zevranta Technologies.
        </p>

        <div className="mt-14 divide-y divide-white/12 border-y border-white/12">
          {POLICY_POINTS.map((item) => (
            <section key={item.title} className="py-8">
              <h2 className="text-[1.15rem] font-medium text-[#F2EFE9]">{item.title}</h2>
              <p className="mt-2.5 max-w-[62ch] text-[0.96rem] leading-relaxed text-[#ABA69D]">
                {item.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <Link href="/" className="text-[0.92rem] text-[#CBC6BD] underline underline-offset-4 hover:text-white">
            Return to main page
          </Link>

          <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="ts-button">
            Open registration form
          </a>
        </div>
      </main>
    </div>
  );
}
