export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdeLEYka8P2L91UR_IYF6jSHST8PjPY3UFmjOccat8-GmEPcQ/viewform';

export const SITE_URL = 'https://zevranta-technologies.vercel.app';

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: '#services', label: 'Capabilities' },
  { href: '#operations', label: 'Operations' },
  { href: '#faq', label: 'Questions' },
  { href: '/policy', label: 'Policy' },
];

export type TrackKey = 'eval' | 'annotation' | 'multimodal' | 'engineering';

export interface WorkTrack {
  key: TrackKey;
  code: string;
  title: string;
  shortDesc: string;
  sampleLabel: string;
  samplePrompt: string;
  checks: readonly { label: string; value: string }[];
  languages: string;
}

export const WORK_TRACKS: readonly WorkTrack[] = [
  {
    key: 'eval',
    code: '01',
    title: 'Model evaluation and RLHF',
    shortDesc: 'Side-by-side response grading, preference ranking, and SFT dataset writing.',
    sampleLabel: 'Specimen · Preference review',
    samplePrompt:
      'Compare Model A against Model B on a multi-step prompt, verify factual claims against sources, and record a written justification.',
    checks: [
      { label: 'Core work', value: 'A/B preference ranking and SFT completions' },
      { label: 'Quality bar', value: 'Citation checks, constraint adherence, written rationale' },
      { label: 'Contributors', value: 'Analytical writers and domain reviewers' },
    ],
    languages: 'English · Hindi · Regional',
  },
  {
    key: 'annotation',
    code: '02',
    title: 'Data annotation and QA',
    shortDesc: 'Taxonomy labelling, entity tagging, and pre-release QA test suites.',
    sampleLabel: 'Specimen · Structured labelling',
    samplePrompt:
      'Tag conversation intent, mark entity spans cleanly, and flag edge cases against baseline regression sets.',
    checks: [
      { label: 'Core work', value: 'Intent classification, entity extraction, sentiment tagging' },
      { label: 'Quality bar', value: 'Inter-reviewer agreement and golden-set spot audits' },
      { label: 'Contributors', value: 'Detail-focused annotators and QA leads' },
    ],
    languages: 'Multilingual text sets',
  },
  {
    key: 'multimodal',
    code: '03',
    title: 'Vision, audio and speech',
    shortDesc: 'Image and video grading, voice recording, and verbatim ASR transcription.',
    sampleLabel: 'Specimen · Multimodal & ASR',
    samplePrompt:
      'Check whether generated visuals match prompt constraints or deliver time-aligned verbatim audio transcripts.',
    checks: [
      { label: 'Core work', value: 'Speech recording, speaker labelling, frame grading' },
      { label: 'Quality bar', value: 'Quiet recording environment and exact timestamp bounds' },
      { label: 'Contributors', value: 'Bilingual speakers across English and Indian languages' },
    ],
    languages: 'English, Hindi, Tamil, Bengali+',
  },
  {
    key: 'engineering',
    code: '04',
    title: 'Software and technical review',
    shortDesc: 'Code verification, debugging checks, and structured technical reasoning tasks.',
    sampleLabel: 'Specimen · Code QA',
    samplePrompt:
      'Run candidate code patches against edge-case tests, trace logical defects, and write reproducible fix notes.',
    checks: [
      { label: 'Core work', value: 'Bug reproduction, code review, STEM reasoning audits' },
      { label: 'Quality bar', value: 'Passing test cases and clear technical explanations' },
      { label: 'Contributors', value: 'Software developers and CS/STEM graduates' },
    ],
    languages: 'Python · TypeScript · Java · C++',
  },
];

export const ALL_DOMAINS: readonly { num: string; name: string; focus: string }[] = [
  { num: '01', name: 'AI model evaluation and response assessment', focus: 'Rubric scoring & factuality' },
  { num: '02', name: 'RLHF and supervised fine-tuning (SFT)', focus: 'Preference ranking & prompts' },
  { num: '03', name: 'Data annotation and labelling', focus: 'Classification & entity tags' },
  { num: '04', name: 'Image and video evaluation', focus: 'Visual grounding & alignment' },
  { num: '05', name: 'Audio recording and transcription', focus: 'Clean speech & verbatim ASR' },
  { num: '06', name: 'AI quality assurance and benchmarking', focus: 'Edge cases & regression tests' },
  { num: '07', name: 'Software and AI research tasks', focus: 'Code validation & technical QA' },
];

export const QUEUE_STAGES: readonly { id: string; stage: string; note: string }[] = [
  { id: 'q1', stage: 'Intake screening', note: 'Reviewing hardware, skills, and language fit' },
  { id: 'q2', stage: 'Platform onboarding', note: 'Independent ID, tax, and payout setup' },
  { id: 'q3', stage: 'Calibration batch', note: 'Pilot task alignment before open queues' },
  { id: 'q4', stage: 'Ongoing spot audit', note: 'Agreement checks across live project batches' },
];

export const WORKFLOW_STEPS: readonly { num: string; title: string; detail: string }[] = [
  {
    num: '01',
    title: 'Profile review',
    detail: 'We check education, language fluency, technical background, hardware, and daily availability.',
  },
  {
    num: '02',
    title: 'Referral and instructions',
    detail: 'Shortlisted candidates receive authorized platform onboarding links and step-by-step guidance.',
  },
  {
    num: '03',
    title: 'Independent verification',
    detail: 'Contributors complete their own genuine ID, tax, and banking setup directly on the platform.',
  },
  {
    num: '04',
    title: 'Qualification and QA',
    detail: 'Applicants complete platform assessments independently before moving into active task queues.',
  },
];

export type FaqTopic = 'all' | 'accounts' | 'eligibility' | 'process';

export interface FaqItem {
  q: string;
  a: string;
  topic: Exclude<FaqTopic, 'all'>;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    q: 'What does Zevranta Technologies actually do?',
    a: 'We recruit, screen, and prepare human contributors for AI evaluation, data annotation, speech transcription, visual grading, and technical QA projects across partner platforms and client workstreams.',
    topic: 'process',
  },
  {
    q: 'Is there any registration fee or training charge?',
    a: 'No. Applying to join our contributor network is free. Zevranta never asks candidates for registration deposits, onboarding fees, or upfront payments.',
    topic: 'accounts',
  },
  {
    q: 'Do I own my contributor accounts and payouts?',
    a: 'Yes. Every contributor registers independently with their own email and phone number, completes ID and bank verification personally, and manages their own account credentials.',
    topic: 'accounts',
  },
  {
    q: 'What equipment and personal documents do I need?',
    a: 'You need to be 18 or older with a valid government ID, access to a laptop or desktop computer, stable internet, and an active bank account in your own name.',
    topic: 'eligibility',
  },
  {
    q: 'What happens after I submit the registration form?',
    a: 'Our coordinators screen your profile against open platform cohorts and contact shortlisted applicants on WhatsApp or email with onboarding instructions.',
    topic: 'process',
  },
  {
    q: 'Do I need prior AI annotation experience to apply?',
    a: 'Not always. Prior annotation, audio, or coding experience helps match you faster, while clear written English or regional language fluency qualifies candidates for entry cohorts.',
    topic: 'eligibility',
  },
];

export const ELIGIBILITY_LIST: readonly string[] = [
  '18+ years old with valid government ID',
  'Access to a laptop or desktop computer',
  'Reliable home or studio internet connection',
  'Personal bank account in your own name',
];
