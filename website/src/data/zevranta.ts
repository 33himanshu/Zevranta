export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdeLEYka8P2L91UR_IYF6jSHST8PjPY3UFmjOccat8-GmEPcQ/viewform';

export const SITE_URL = 'https://zevranta-technologies.vercel.app';

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: '#services', label: 'Services' },
  { href: '#operations', label: 'Operations' },
  { href: '#faq', label: 'FAQ' },
  { href: '#apply', label: 'Join' },
];

export type TrackKey = 'eval' | 'annotation' | 'multimodal' | 'engineering';

export interface WorkTrack {
  key: TrackKey;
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
    title: 'Model Evaluation & RLHF',
    shortDesc: 'Side-by-side response grading, preference ranking, and SFT dataset writing.',
    sampleLabel: 'Task Specimen · Preference Audit',
    samplePrompt:
      'Compare Model A vs Model B against a 6-point factuality, completeness, and safety rubric.',
    checks: [
      { label: 'Core work', value: 'A/B preference ranking & golden SFT completions' },
      { label: 'Quality bar', value: 'Factual citations, constraint checks & written rationale' },
      { label: 'Reviewers', value: 'Analytical writers & subject specialists' },
    ],
    languages: 'English · Hindi · Regional',
  },
  {
    key: 'annotation',
    title: 'Data Annotation & Benchmarking',
    shortDesc: 'Taxonomy labelling, entity tagging, and pre-release QA test suites.',
    sampleLabel: 'Task Specimen · Taxonomy & QA',
    samplePrompt:
      'Tag conversation intent, extract structured entities, and audit edge-case regression sets.',
    checks: [
      { label: 'Core work', value: 'Classification, entity extraction & sentiment tagging' },
      { label: 'Quality bar', value: 'Inter-annotator agreement & spot-checked golden sets' },
      { label: 'Reviewers', value: 'Detail-focused annotators & QA leads' },
    ],
    languages: 'Multilingual & Domain Sets',
  },
  {
    key: 'multimodal',
    title: 'Vision, Audio & Speech',
    shortDesc: 'Image/video assessment, voice recording, and verbatim ASR transcription.',
    sampleLabel: 'Task Specimen · Multimodal Review',
    samplePrompt:
      'Verify visual grounding across generated frames or deliver time-aligned verbatim audio transcripts.',
    checks: [
      { label: 'Core work', value: 'Speech collection, speaker labelling & frame grading' },
      { label: 'Quality bar', value: 'Clean audio setup & exact timestamp alignment' },
      { label: 'Reviewers', value: 'Bilingual speakers (English, Hindi, Tamil, Bengali, Marathi+)' },
    ],
    languages: 'English & Indian Languages',
  },
  {
    key: 'engineering',
    title: 'Software & Technical Research',
    shortDesc: 'Code-generation verification, debugging reviews, and structured technical tasks.',
    sampleLabel: 'Task Specimen · Code Verification',
    samplePrompt:
      'Inspect generated patches, test failing edge cases locally, and explain logic flaws clearly.',
    checks: [
      { label: 'Core work', value: 'Bug reproduction, code quality checks & STEM reasoning' },
      { label: 'Quality bar', value: 'Executable test cases & clean technical explanations' },
      { label: 'Reviewers', value: 'Software developers & CS/STEM graduates' },
    ],
    languages: 'Python · TypeScript · Java · C++',
  },
];

export const ALL_DOMAINS: readonly { num: string; name: string }[] = [
  { num: '01', name: 'AI Model Evaluation & Response Assessment' },
  { num: '02', name: 'RLHF & Supervised Fine-Tuning (SFT)' },
  { num: '03', name: 'Data Annotation & Labelling' },
  { num: '04', name: 'Image & Video Evaluation' },
  { num: '05', name: 'Audio Recording & Transcription' },
  { num: '06', name: 'AI Quality Assurance & Benchmarking' },
  { num: '07', name: 'Software & AI Research Tasks' },
];

export const WORKFLOW_STEPS: readonly { num: string; title: string; detail: string }[] = [
  {
    num: '01',
    title: 'Profile review',
    detail: 'We review education, language fluency, skills, hardware, and daily hours.',
  },
  {
    num: '02',
    title: 'Guided onboarding',
    detail: 'Shortlisted applicants receive clear instructions and referral links for active platforms.',
  },
  {
    num: '03',
    title: 'Verification & tests',
    detail: 'Contributors complete their own ID, tax, bank details, and platform qualification checks.',
  },
  {
    num: '04',
    title: 'Calibration & QA',
    detail: 'Pilot batches and ongoing feedback help contributors maintain steady task quality.',
  },
];

export const FAQ_ITEMS: readonly { q: string; a: string }[] = [
  {
    q: 'What does Zevranta Technologies do?',
    a: 'We recruit, screen, and support human contributors working on AI evaluation, data annotation, audio transcription, visual review, and software QA across partner platforms and direct projects.',
  },
  {
    q: 'Is there any registration fee or upfront charge?',
    a: 'No. Applying to join Zevranta’s contributor network is completely free. We never charge candidates for registration, referrals, or assessments.',
  },
  {
    q: 'Do I create and own my own platform accounts?',
    a: 'Yes. Contributors register independently with their own email and phone number, complete genuine identity and banking verification personally, and manage their own accounts.',
  },
  {
    q: 'What hardware and qualifications are needed?',
    a: 'Applicants must be 18 or older with a laptop or desktop computer, reliable internet, valid government ID, and a personal bank account. Specific language or coding skills are matched per project.',
  },
  {
    q: 'How long does it take to hear back after applying?',
    a: 'We review new submissions on a rolling basis as project seats open and reach out via WhatsApp or email when your profile matches an active workstream.',
  },
];

export const ELIGIBILITY_LIST: readonly string[] = [
  '18+ years old with valid government ID',
  'Access to a laptop or desktop computer',
  'Stable internet connection',
  'Personal bank account in your own name',
];
