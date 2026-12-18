export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdeLEYka8P2L91UR_IYF6jSHST8PjPY3UFmjOccat8-GmEPcQ/viewform';

export const SITE_URL = 'https://zevranta-technologies.vercel.app';

export type TrackKey = 'eval' | 'annotation' | 'multimodal' | 'engineering';

export interface WorkTrack {
  key: TrackKey;
  label: string;
  heading: string;
  summary: string;
  deliverables: string;
  languages: string;
  examplePrompt: string;
}

export const WORK_TRACKS: readonly WorkTrack[] = [
  {
    key: 'eval',
    label: 'Model evaluation',
    heading: 'Side-by-side response grading and RLHF',
    summary:
      'Reviewers compare candidate answers against written rubrics, check factual claims against sources, and record why one output beats another.',
    deliverables: 'Preference rankings, factual audit notes, SFT reference completions',
    languages: 'English, Hindi, and regional languages',
    examplePrompt:
      'Prompt: Summarize reserve bank rate rules without guessing unpublished dates. Verify each cited policy against the source paragraph.',
  },
  {
    key: 'annotation',
    label: 'Data labelling',
    heading: 'Structured annotation and benchmark QA',
    summary:
      'Contributors classify intent, tag entity spans, and run structured regression checks on pre-release test sets.',
    deliverables: 'Labeled datasets, taxonomy tags, spot-audit discrepancy logs',
    languages: 'Multilingual text and domain sets',
    examplePrompt:
      'Prompt: Label customer support intents across 40 mixed Hindi-English messages without dropping edge-case escalation tags.',
  },
  {
    key: 'multimodal',
    label: 'Speech and vision',
    heading: 'Audio recording, transcription, and image review',
    summary:
      'Bilingual speakers record clean voice prompts, transcribe conversations verbatim with timestamps, and check image or video outputs.',
    deliverables: 'Clean speech recordings, time-aligned transcripts, visual prompt scores',
    languages: 'English, Hindi, Tamil, Telugu, Bengali, Marathi',
    examplePrompt:
      'Prompt: Transcribe a two-speaker technical call verbatim with speaker labels and flag background clipping above threshold.',
  },
  {
    key: 'engineering',
    label: 'Software QA',
    heading: 'Code verification and technical research',
    summary:
      'Developers inspect generated code, reproduce edge-case bugs locally, and write clear explanations for failed test suites.',
    deliverables: 'Reviewed patches, failing test reproductions, debugging notes',
    languages: 'Python, TypeScript, Java, C++',
    examplePrompt:
      'Prompt: Run the candidate pagination patch against empty arrays and tie-breaker timestamps, then explain where cursor ordering breaks.',
  },
];

export const REQUIREMENTS: readonly { term: string; detail: string }[] = [
  { term: 'Age and ID', detail: '18 or older with genuine government-issued photo ID' },
  { term: 'Computer', detail: 'Working laptop or desktop with Windows, macOS, or Linux' },
  { term: 'Connection', detail: 'Stable home or workspace internet for timed assessments' },
  { term: 'Bank account', detail: 'Active personal bank account in your own name for platform payouts' },
];

export const QUESTIONS: readonly { q: string; a: string }[] = [
  {
    q: 'Is there any registration or training fee?',
    a: 'No. Registration is free and Zevranta never asks applicants for deposits, onboarding fees, or upfront payments.',
  },
  {
    q: 'Who owns my contributor account and payouts?',
    a: 'You do. Contributors register with their own email and phone number, complete ID and tax checks personally, and receive payouts directly.',
  },
  {
    q: 'Do I need prior annotation experience?',
    a: 'Not always. Prior platform work helps match you faster, while strong reading comprehension and clear writing qualify candidates for entry assessments.',
  },
  {
    q: 'How does Zevranta contact shortlisted applicants?',
    a: 'Coordinators review new profiles as project seats open and contact shortlisted candidates by WhatsApp or email with onboarding instructions.',
  },
];
