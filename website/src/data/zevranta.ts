export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdeLEYka8P2L91UR_IYF6jSHST8PjPY3UFmjOccat8-GmEPcQ/viewform';

export const SITE_URL = 'https://zevranta-technologies.vercel.app';

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: '#audience', label: 'How It Works' },
  { href: '#domains', label: 'Specializations' },
  { href: '#onboarding', label: 'Onboarding' },
  { href: '#faq', label: 'FAQ' },
  { href: '/policy', label: 'Policy' },
];

export const MARQUEE_ITEMS: readonly string[] = [
  'RLHF Preference Ranking',
  'Model Response Evaluation',
  'Supervised Fine-Tuning (SFT)',
  'English & Hindi Audio ASR',
  'Image & Video Grounding',
  'Software & Code QA',
  'Tamil, Telugu, Bengali & Marathi',
  'Rubric-Calibrated Audits',
];

export interface WorkbenchTask {
  id: 'rlhf' | 'asr' | 'code';
  tabLabel: string;
  rubricTitle: string;
  prompt: string;
  optionA: { label: string; text: string; pass: boolean; note: string };
  optionB: { label: string; text: string; pass: boolean; note: string };
  tag: string;
}

export const WORKBENCH_TASKS: readonly WorkbenchTask[] = [
  {
    id: 'rlhf',
    tabLabel: 'RLHF Eval',
    rubricTitle: 'Preference Ranking · Blind A/B',
    prompt:
      'Summarize the policy rules from the provided brief without adding dates that are not stated.',
    optionA: {
      label: 'Response A',
      text: 'The policy took effect on March 12, 2024 and applies to all remote cohorts.',
      pass: false,
      note: 'Hallucinates an unverified date missing from the source brief.',
    },
    optionB: {
      label: 'Response B',
      text: 'Applies to all remote cohorts; no effective date is specified in the provided brief.',
      pass: true,
      note: 'Accurate to the source and flags missing information clearly.',
    },
    tag: 'English · Hindi',
  },
  {
    id: 'asr',
    tabLabel: 'Audio ASR',
    rubricTitle: 'Verbatim Transcription · Speech',
    prompt:
      'Transcribe the 12-second Hindi-English clip verbatim with accurate speaker switch bounds.',
    optionA: {
      label: 'Draft A',
      text: '[00:00] Yeah we can start tomorrow morning.',
      pass: false,
      note: 'Drops Hinglish phrasing and misses Speaker 2 turn at 00:06.',
    },
    optionB: {
      label: 'Transcript B',
      text: '[00:00 S1] Haan, kal subah start karte hain. [00:06 S2] Done, I will share the link.',
      pass: true,
      note: 'Exact verbatim words with accurate speaker and timestamp bounds.',
    },
    tag: 'Hindi · Hinglish · Tamil',
  },
  {
    id: 'code',
    tabLabel: 'Code QA',
    rubricTitle: 'Patch Audit · Edge Cases',
    prompt:
      'Verify whether the pagination cursor helper handles duplicate timestamps safely.',
    optionA: {
      label: 'Patch A',
      text: 'Filters items where createdAt > lastCursor without a secondary ID tie-breaker.',
      pass: false,
      note: 'Silently drops rows that share the same millisecond timestamp.',
    },
    optionB: {
      label: 'Patch B',
      text: 'Orders deterministically by (createdAt, id) and verifies equal-timestamp pagination.',
      pass: true,
      note: 'Cursor ordering verified with an equal-timestamp edge-case test.',
    },
    tag: 'Python · TypeScript · Java',
  },
];

export type AudienceTab = 'contributors' | 'partners';

export interface AudienceContent {
  headline: string;
  description: string;
  highlights: readonly { title: string; detail: string }[];
  ctaLabel: string;
  ctaHref: string;
  ctaExternal: boolean;
}

export const AUDIENCE_DATA: Record<AudienceTab, AudienceContent> = {
  contributors: {
    headline: 'Built for thoughtful contributors across India.',
    description:
      'Join a structured network working on flexible remote AI evaluation, language transcription, visual grading, and software review tasks—with transparent onboarding and zero fees.',
    highlights: [
      {
        title: 'Direct account ownership',
        detail:
          'You register with your own email, phone, government ID, and personal bank account—keeping 100% control of your profile and payouts.',
      },
      {
        title: 'Guided qualification prep',
        detail:
          'Clear SOPs and rubric walkthroughs help you understand assessment criteria before taking platform qualification tests.',
      },
      {
        title: 'Flexible remote batches',
        detail:
          'Choose daily hours (from 1–2 hrs to full-time) across evaluation, audio, writing, or software engineering tracks.',
      },
      {
        title: 'Zero registration charges',
        detail:
          'Applying to Zevranta is completely free. We never charge deposits, onboarding fees, or referral costs.',
      },
    ],
    ctaLabel: 'Apply as Contributor',
    ctaHref: FORM_URL,
    ctaExternal: true,
  },
  partners: {
    headline: 'Managed human intelligence pods built in India.',
    description:
      'Zevranta Technologies sources, screens, and coordinates multilingual, analytical, and technical contributor cohorts aligned to your annotation guidelines and quality benchmarks.',
    highlights: [
      {
        title: 'Rubric-calibrated teams',
        detail:
          'Contributors train on concrete pass/fail rubrics and pilot calibration sets before entering live production queues.',
      },
      {
        title: 'Multilingual & Indic depth',
        detail:
          'Coverage across English, Hindi, Hinglish, Bengali, Tamil, Telugu, and Marathi for text, speech collection, and ASR.',
      },
      {
        title: 'STEM & engineering talent',
        detail:
          'Access vetted computer science graduates and developers for code debugging, unit test audits, and technical reasoning.',
      },
      {
        title: 'Multi-pass spot audits',
        detail:
          'Inter-annotator agreement checks and coordinator reviews keep annotation consistency high as queues scale.',
      },
    ],
    ctaLabel: 'Explore Team Capabilities',
    ctaHref: '#domains',
    ctaExternal: false,
  },
};

export interface Specialization {
  key: string;
  title: string;
  badge: string;
  description: string;
  tags: readonly string[];
}

export const SPECIALIZATIONS: readonly Specialization[] = [
  {
    key: 'rlhf',
    title: 'Model Evaluation & RLHF',
    badge: 'Core Track',
    description:
      'Side-by-side response ranking, rubric accuracy grading, hallucination checks, and golden SFT dataset writing.',
    tags: ['Preference Ranking', 'SFT Writing', 'Safety Checks'],
  },
  {
    key: 'code',
    title: 'Software & Technical QA',
    badge: 'Engineering',
    description:
      'Code-generation validation, repository debugging reviews, edge-case test authoring, and STEM reasoning checks.',
    tags: ['Python', 'TypeScript / JS', 'Java / C++'],
  },
  {
    key: 'audio',
    title: 'Speech & Audio ASR',
    badge: 'Multilingual',
    description:
      'Clean voice recording, speaker turn labelling, and verbatim time-aligned transcription across Indian and global languages.',
    tags: ['English & Hindi', 'Hinglish', 'Tamil / Bengali / Marathi'],
  },
  {
    key: 'vision',
    title: 'Image & Video Review',
    badge: 'Multimodal',
    description:
      'Frame-level visual grounding, prompt-to-image alignment grading, and realism/artifact audits.',
    tags: ['Visual Grounding', 'Frame QA', 'Prompt Alignment'],
  },
  {
    key: 'annotation',
    title: 'Data Annotation & Labelling',
    badge: 'Datasets',
    description:
      'Taxonomy classification, intent tagging, entity extraction, and domain-specific dataset preparation.',
    tags: ['Entity Tagging', 'Classification', 'Consistency Audits'],
  },
  {
    key: 'benchmarking',
    title: 'AI QA & Benchmarking',
    badge: 'Verification',
    description:
      'Pre-release model stress-testing, edge-case probing, and regression benchmark verification.',
    tags: ['Regression QA', 'Red-Teaming', 'Benchmark Scoring'],
  },
];

export const ONBOARDING_STEPS: readonly { num: string; title: string; detail: string }[] = [
  {
    num: '01',
    title: 'Submit the 3-minute form',
    detail: 'Share your education, languages, skills, daily hours, hardware setup, and optional PDF resume.',
  },
  {
    num: '02',
    title: 'Screening & referral link',
    detail: 'Shortlisted profiles receive authorized onboarding links and written setup instructions.',
  },
  {
    num: '03',
    title: 'Guided training & prep',
    detail: 'We provide structured training, clear SOPs, and rubric walkthroughs to get you ready for assessments.',
  },
  {
    num: '04',
    title: 'Qualify & start tasks',
    detail: 'Complete platform qualification assessments independently and monitor invites for active batches.',
  },
];

export const ELIGIBILITY_LIST: readonly { id: string; label: string }[] = [
  { id: 'age', label: '18+ years old with valid government photo ID' },
  { id: 'device', label: 'Access to a working laptop or desktop computer' },
  { id: 'net', label: 'Stable home or workspace internet connection' },
  { id: 'bank', label: 'Personal bank account in your own name' },
];

export const FAQ_ITEMS: readonly { q: string; a: string }[] = [
  {
    q: 'What does Zevranta Technologies do?',
    a: 'We recruit, screen, and support human contributors working on AI evaluation, data annotation, audio transcription, image review, and software QA across partner platforms and client projects.',
  },
  {
    q: 'Is there any fee to register or get referred?',
    a: 'No. Applying to Zevranta is completely free. We never charge registration fees, training charges, or security deposits.',
  },
  {
    q: 'Do I own my contributor account and earnings?',
    a: 'Yes. Contributors register independently using their own email and phone number, complete ID and bank verification personally, and receive payouts directly.',
  },
  {
    q: 'Do I need prior AI annotation experience?',
    a: 'Not always. Prior platform experience helps match you faster, while strong English or regional language comprehension qualifies applicants for entry evaluations.',
  },
  {
    q: 'How and when will I hear back after applying?',
    a: 'Coordinators review new profiles continuously as project cohorts open and reach out via WhatsApp or email.',
  },
];
