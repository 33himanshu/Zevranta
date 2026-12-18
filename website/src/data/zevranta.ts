export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdeLEYka8P2L91UR_IYF6jSHST8PjPY3UFmjOccat8-GmEPcQ/viewform';

export const SITE_URL = 'https://zevranta-technologies.vercel.app';

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: '#work', label: 'What We Do' },
  { href: '#process', label: 'How It Works' },
  { href: '#focus', label: 'Roadmap' },
  { href: '#apply', label: 'Contributors' },
];

export type WorkstreamKey = 'llm' | 'eval' | 'media' | 'code';

export interface WorkstreamSpec {
  key: WorkstreamKey;
  label: string;
  heading: string;
  summary: string;
  rows: readonly { item: string; detail: string }[];
}

export const WORKSTREAM_SPECS: readonly WorkstreamSpec[] = [
  {
    key: 'llm',
    label: 'RLHF & SFT',
    heading: 'Preference ranking & training sets',
    summary:
      'Trained contributors write clear reference prompts, rank side-by-side model answers, and flag factual or policy errors against written rubrics.',
    rows: [
      { item: 'Side-by-side comparisons', detail: 'Ranked judgments with short written rationales' },
      { item: 'Supervised fine-tuning', detail: 'Original prompts and step-by-step reference answers' },
      { item: 'Safety & tone checks', detail: 'Policy review before release candidates ship' },
    ],
  },
  {
    key: 'eval',
    label: 'Model Eval',
    heading: 'Factuality & instruction checks',
    summary:
      'Human reviewers test whether model outputs actually follow constraints, cite accurate information, and hold up across updates.',
    rows: [
      { item: 'Factuality verification', detail: 'Claim checking against trusted primary sources' },
      { item: 'Rubric-based grading', detail: 'Consistent scoring across accuracy and completeness' },
      { item: 'Regression audits', detail: 'Comparing new checkpoints against baseline runs' },
    ],
  },
  {
    key: 'media',
    label: 'Audio & Vision',
    heading: 'Speech, image & video labelling',
    summary:
      'Language and multimodal specialists handle speech recording, verbatim transcription, visual grading, and structured tagging.',
    rows: [
      { item: 'Speech & transcription', detail: 'Clean recordings and time-aligned ASR in English & Indian languages' },
      { item: 'Image & video checks', detail: 'Prompt alignment, visual defects, and frame review' },
      { item: 'Dataset taxonomy', detail: 'Entity, intent, and category labelling at volume' },
    ],
  },
  {
    key: 'code',
    label: 'Code & QA',
    heading: 'Technical & software review',
    summary:
      'Developers and analytical reviewers check code outputs, reproduce edge-case bugs, and document technical reasoning tasks.',
    rows: [
      { item: 'Code output review', detail: 'Checking correctness, edge cases, and readability' },
      { item: 'Debugging tasks', detail: 'Validating fixes across real repository scenarios' },
      { item: 'Research synthesis', detail: 'Structured verification on domain-heavy topics' },
    ],
  },
];

export type PracticeCategory = 'all' | 'text' | 'multimodal' | 'technical';

export const PRACTICE_FILTERS: readonly { key: PracticeCategory; label: string }[] = [
  { key: 'all', label: 'All areas (7)' },
  { key: 'text', label: 'Evaluation & RLHF' },
  { key: 'multimodal', label: 'Vision & Speech' },
  { key: 'technical', label: 'QA & Software' },
];

export interface PracticeArea {
  num: string;
  group: string;
  category: Exclude<PracticeCategory, 'all'>;
  title: string;
  description: string;
}

export const PRACTICE_AREAS: readonly PracticeArea[] = [
  {
    num: '01',
    group: 'Evaluation',
    category: 'text',
    title: 'AI Model Evaluation & Response Assessment',
    description:
      'Side-by-side response ranking, rubric scoring, hallucination checks, and safety review for language models.',
  },
  {
    num: '02',
    group: 'Training Data',
    category: 'text',
    title: 'RLHF & Supervised Fine-Tuning',
    description:
      'Prompt authoring, multi-turn preference comparisons, golden completions, and clear reasoning traces.',
  },
  {
    num: '03',
    group: 'Labelling',
    category: 'text',
    title: 'Data Annotation & Classification',
    description:
      'Entity extraction, intent tagging, sentiment labelling, and custom dataset cleanup checked for inter-reviewer agreement.',
  },
  {
    num: '04',
    group: 'Vision',
    category: 'multimodal',
    title: 'Image & Video Evaluation',
    description:
      'Frame-by-frame visual checks, prompt-to-output alignment grading, realism checks, and visual grounding.',
  },
  {
    num: '05',
    group: 'Speech & ASR',
    category: 'multimodal',
    title: 'Audio Recording & Transcription',
    description:
      'Clean voice collection, verbatim and time-stamped transcription, speaker labelling, and multilingual checks across English and Indian languages.',
  },
  {
    num: '06',
    group: 'Quality',
    category: 'technical',
    title: 'AI Quality Assurance & Benchmarking',
    description:
      'Structured test cases, edge-case probing, and human benchmark audits before model launches.',
  },
  {
    num: '07',
    group: 'Engineering',
    category: 'technical',
    title: 'Software & Technical Research Tasks',
    description:
      'Code review, debugging validation, technical writing checks, and domain research handled by vetted engineers.',
  },
];

export const PROCESS_STAGES: readonly { step: string; title: string; copy: string }[] = [
  {
    step: 'Step 1',
    title: 'Clear task guidelines',
    copy: 'Every project starts with written rules, edge-case examples, and concrete pass/fail rubrics.',
  },
  {
    step: 'Step 2',
    title: 'Candidate screening',
    copy: 'We review language fluency, domain fit, computer setup, and availability before onboarding.',
  },
  {
    step: 'Step 3',
    title: 'Guided onboarding',
    copy: 'Contributors complete platform registration, independent ID verification, and qualification tests.',
  },
  {
    step: 'Step 4',
    title: 'Pilot & calibration',
    copy: 'Small test batches align reviewers on edge cases before full task volume begins.',
  },
  {
    step: 'Step 5',
    title: 'Spot audits & review',
    copy: 'Ongoing agreement checks and targeted feedback keep error rates low across active batches.',
  },
  {
    step: 'Step 6',
    title: 'Flexible scaling',
    copy: 'Add capacity across new languages, technical specialties, or multimodal queues as demand shifts.',
  },
];

export const EXPANSION_COLUMNS: readonly {
  stage: string;
  title: string;
  points: readonly string[];
}[] = [
  {
    stage: 'Current Focus',
    title: 'Multi-platform contributor cohorts',
    points: [
      'Onboarding qualified evaluators onto active AI data platforms',
      'Running RLHF ranking, SFT writing, and benchmark QA workflows',
      'Helping new contributors clear qualification assessments cleanly',
    ],
  },
  {
    stage: 'Growing Next',
    title: 'Regional languages & technical pods',
    points: [
      'Hindi, Hinglish, Tamil, Telugu, Bengali, Marathi, and English audio/text teams',
      'Focused cohorts for STEM graduates and working software developers',
      'Dedicated image and video review groups',
    ],
  },
  {
    stage: 'Long Term',
    title: 'Direct client & lab operations',
    points: [
      'Managed evaluation teams tailored to specific model stacks',
      'Consistent workstreams spanning multiple client releases',
      'Ongoing domain red-teaming and reliability audits',
    ],
  },
];

export const CONTRIBUTOR_CHECKS: readonly { label: string; value: string }[] = [
  { label: 'Age & ID', value: '18+ with valid government ID' },
  { label: 'Hardware', value: 'Laptop or desktop + stable internet' },
  { label: 'Payouts', value: 'Personal bank account in your name' },
  { label: 'Registration', value: '3 short sections + optional PDF resume' },
];
