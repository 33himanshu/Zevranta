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
  { href: '#faq', label: 'Readiness & FAQ' },
  { href: '/policy', label: 'Policy' },
];

export const MARQUEE_ITEMS: readonly string[] = [
  'RLHF Preference Ranking',
  'Model Response Evaluation',
  'Supervised Fine-Tuning (SFT)',
  'English & Hindi Audio ASR',
  'Image & Video Grounding',
  'Software & Code QA',
  'Tamil, Bengali & Marathi',
  'Rubric-Calibrated Audits',
];

export interface LiveEvalScenario {
  id: string;
  badge: string;
  track: string;
  prompt: string;
  checks: readonly { label: string; status: 'Passed' | 'Calibrated' | 'Verified' }[];
  languages: string;
}

export const LIVE_HERO_SCENARIOS: readonly LiveEvalScenario[] = [
  {
    id: 'rlhf',
    badge: 'RLHF & Model Eval',
    track: 'Preference Ranking · A/B',
    prompt: 'Verify policy cutoff dates against source text without inventing unpublished updates.',
    checks: [
      { label: 'Source citation check', status: 'Verified' },
      { label: 'Instruction constraints', status: 'Passed' },
      { label: 'Tone & hallucination scan', status: 'Calibrated' },
    ],
    languages: 'English · Hindi',
  },
  {
    id: 'asr',
    badge: 'Speech & Multimodal',
    track: 'Verbatim ASR · Time-Aligned',
    prompt: 'Transcribe bilingual speaker turn at 00:42 with clean regional pronunciation tags.',
    checks: [
      { label: 'Speaker boundary sync', status: 'Verified' },
      { label: 'Verbatim word match', status: 'Passed' },
      { label: 'Audio clarity check', status: 'Calibrated' },
    ],
    languages: 'Hindi · Hinglish · Tamil',
  },
  {
    id: 'code',
    badge: 'Code & Technical QA',
    track: 'Patch Review · Edge Cases',
    prompt: 'Test cursor pagination patch against empty arrays and duplicate timestamps.',
    checks: [
      { label: 'Reproducible edge test', status: 'Verified' },
      { label: 'Regression test run', status: 'Passed' },
      { label: 'Root-cause rationale', status: 'Calibrated' },
    ],
    languages: 'Python · TypeScript · Java',
  },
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

export const CORE_CAPABILITIES: readonly { title: string; tag: string; desc: string }[] = [
  {
    title: 'AI Model Evaluation',
    tag: 'Alignment',
    desc: 'Rubric-based response scoring, factuality verification, hallucination checks, and tone calibration.',
  },
  {
    title: 'RLHF & SFT Datasets',
    tag: 'Training Data',
    desc: 'High-signal prompt writing, multi-turn preference comparisons, and clean reasoning traces.',
  },
  {
    title: 'Data Annotation & Labelling',
    tag: 'Curation',
    desc: 'Entity extraction, intent tagging, taxonomy classification, and consistent dataset curation.',
  },
  {
    title: 'Image & Video Evaluation',
    tag: 'Vision',
    desc: 'Frame-level visual verification, aesthetic/realism checks, and prompt-output alignment.',
  },
  {
    title: 'Audio & Transcription',
    tag: 'Speech & ASR',
    desc: 'Clean speech collection, speaker labelling, and verbatim transcription across English and Indian languages.',
  },
  {
    title: 'QA & Benchmarking',
    tag: 'Verification',
    desc: 'Structured test suites, edge-case probing, and human audits before model releases.',
  },
  {
    title: 'Software & Research Tasks',
    tag: 'Engineering',
    desc: 'Code-generation validation, repository debugging checks, and structured technical research workflows.',
  },
];

export const PIPELINE_PULSE_ITEMS: readonly { id: string; stage: string; detail: string }[] = [
  { id: 'p1', stage: 'Intake Screening', detail: 'Hardware, language fluency, and skill review' },
  { id: 'p2', stage: 'Partner Onboarding', detail: 'Independent ID verification and payout setup' },
  { id: 'p3', stage: 'Calibration Pilot', detail: 'Written rubric alignment on edge-case examples' },
  { id: 'p4', stage: 'Production & QA', detail: 'Spot-checked batches and ongoing coordinator support' },
];

export const AUDIO_LANGUAGES: readonly string[] = [
  'English',
  'Hindi',
  'Hinglish',
  'Bengali',
  'Tamil',
  'Telugu',
  'Marathi',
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

export const ELIGIBILITY_LIST: readonly { id: string; label: string }[] = [
  { id: 'age', label: '18+ years old with valid government ID' },
  { id: 'device', label: 'Access to a laptop or desktop computer' },
  { id: 'net', label: 'Stable home or studio internet connection' },
  { id: 'bank', label: 'Personal bank account in your own name' },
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
