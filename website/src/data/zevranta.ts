export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdeLEYka8P2L91UR_IYF6jSHST8PjPY3UFmjOccat8-GmEPcQ/viewform';

export const SITE_URL = 'https://zevranta-technologies.vercel.app';

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#operations', label: 'How It Works' },
  { href: '#faq', label: 'FAQ' },
  { href: '/policy', label: 'Policy' },
];

export type TrackKey = 'eval' | 'annotation' | 'multimodal' | 'engineering';

export interface WorkTrack {
  key: TrackKey;
  title: string;
  subtitle: string;
  samplePrompt: string;
  comparisonA: string;
  comparisonB: string;
  deliverables: string;
  languages: string;
}

export const WORK_TRACKS: readonly WorkTrack[] = [
  {
    key: 'eval',
    title: 'Model Evaluation & RLHF',
    subtitle: 'Side-by-side response grading, preference ranking, and SFT writing.',
    samplePrompt:
      'Summarize the policy cutoff dates using only the provided brief without assuming unpublished updates.',
    comparisonA:
      'Response A — Fluent tone, but adds an unverified 2024 effective date missing from the source.',
    comparisonB:
      'Response B — Quotes only verified rules, flags the missing date explicitly, and matches the rubric.',
    deliverables: 'A/B preference rankings, factual checks, SFT reference completions',
    languages: 'English, Hindi & Regional',
  },
  {
    key: 'annotation',
    title: 'Data Annotation & Benchmarking',
    subtitle: 'Taxonomy classification, entity tagging, and pre-release QA test suites.',
    samplePrompt:
      'Tag customer support intents across 40 mixed Hindi-English messages without dropping escalation flags.',
    comparisonA:
      'Draft tag — Labels general inquiry only; misses urgent billing dispute span.',
    comparisonB:
      'Audited tag — Captures primary intent, sub-category, and escalation span cleanly.',
    deliverables: 'Entity tags, sentiment & intent datasets, golden-set spot checks',
    languages: 'Multilingual Text Sets',
  },
  {
    key: 'multimodal',
    title: 'Vision, Audio & Speech',
    subtitle: 'Audio recording, verbatim ASR transcription, and image/video review.',
    samplePrompt:
      'Transcribe a two-speaker call verbatim with timestamps and verify generated frame prompt accuracy.',
    comparisonA:
      'Raw ASR — Drops speaker switch at 00:42 and normalizes regional pronunciation.',
    comparisonB:
      'Verified transcript — Exact verbatim wording, clean speaker labels, and frame alignment notes.',
    deliverables: 'Clean voice samples, time-aligned transcripts, multimodal grading',
    languages: 'English, Hindi, Tamil, Bengali, Marathi+',
  },
  {
    key: 'engineering',
    title: 'Software & Technical QA',
    subtitle: 'Code review, debugging validation, and structured technical tasks.',
    samplePrompt:
      'Test a candidate pagination patch against empty lists and identical timestamps to isolate cursor bugs.',
    comparisonA:
      'Unchecked patch — Passes simple arrays, silently skips duplicate timestamps.',
    comparisonB:
      'Verified review — Reproduces the cursor bug with a minimal test and documents the fix.',
    deliverables: 'Code audits, executable edge-case checks, debugging notes',
    languages: 'Python, TypeScript, Java, C++',
  },
];

export const CORE_CAPABILITIES: readonly { title: string; desc: string }[] = [
  {
    title: 'AI Model Evaluation',
    desc: 'Rubric-based response scoring, factuality verification, hallucination checks, and tone calibration.',
  },
  {
    title: 'RLHF & SFT Datasets',
    desc: 'High-signal prompt writing, multi-turn preference comparisons, and clean reasoning traces.',
  },
  {
    title: 'Data Annotation & Labelling',
    desc: 'Entity extraction, intent tagging, taxonomy classification, and consistent dataset curation.',
  },
  {
    title: 'Image & Video Evaluation',
    desc: 'Frame-level visual verification, aesthetic/realism checks, and prompt-output alignment.',
  },
  {
    title: 'Audio & Transcription',
    desc: 'Clean speech collection, speaker labelling, and verbatim transcription across English and Indian languages.',
  },
  {
    title: 'QA & Benchmarking',
    desc: 'Structured test suites, edge-case probing, and human audits before model releases.',
  },
  {
    title: 'Software & Research Tasks',
    desc: 'Code-generation validation, repository debugging checks, and technical research workflows.',
  },
];

export const WORKFLOW_STEPS: readonly { step: string; title: string; detail: string }[] = [
  {
    step: '01',
    title: 'Profile Screening',
    detail: 'We review education, language fluency, technical skills, computer setup, and daily hours.',
  },
  {
    step: '02',
    title: 'Guided Onboarding',
    detail: 'Shortlisted applicants receive official platform referral links and clear setup steps.',
  },
  {
    step: '03',
    title: 'Independent Verification',
    detail: 'Contributors complete their own ID, tax, and bank details directly on the platform.',
  },
  {
    step: '04',
    title: 'Assessments & QA',
    detail: 'Qualify through platform assessments and maintain high accuracy across active batches.',
  },
];

export const ELIGIBILITY_LIST: readonly string[] = [
  '18+ years old with valid government ID',
  'Access to a laptop or desktop computer',
  'Stable home or studio internet connection',
  'Personal bank account in your own name',
];

export const FAQ_ITEMS: readonly { q: string; a: string }[] = [
  {
    q: 'What does Zevranta Technologies do?',
    a: 'We recruit, screen, and support human contributors working on AI evaluation, data annotation, audio transcription, image review, and software QA across partner platforms and direct projects.',
  },
  {
    q: 'Is there any registration fee?',
    a: 'No. Applying to join our contributor network is completely free. We never charge candidates for registration, referrals, or onboarding.',
  },
  {
    q: 'Do I own my platform accounts and payouts?',
    a: 'Yes. Every contributor registers independently with their own email and phone number, completes genuine ID and bank verification personally, and manages their own earnings.',
  },
  {
    q: 'Do I need prior experience to apply?',
    a: 'Not always. Prior annotation, transcription, or coding experience helps match you faster, while strong English or regional language fluency qualifies candidates for entry cohorts.',
  },
  {
    q: 'How will I know if my profile is shortlisted?',
    a: 'Our coordinators review submissions on a rolling basis as project seats open and reach out via WhatsApp or email.',
  },
];
