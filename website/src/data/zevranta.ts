export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdeLEYka8P2L91UR_IYF6jSHST8PjPY3UFmjOccat8-GmEPcQ/viewform';

export const SITE_URL = 'https://zevranta-technologies.vercel.app';

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: '#capabilities', label: 'What We Do' },
  { href: '#delivery', label: 'How We Deliver' },
  { href: '#roadmap', label: "What We're Building" },
  { href: '#contribute', label: 'Work With Us' },
];

export interface HeroMetric {
  title: string;
  subtitle: string;
}

export const HERO_METRICS: readonly HeroMetric[] = [
  { title: '7 Core Domains', subtitle: 'RLHF, Eval, Vision, Audio & Code' },
  { title: 'Multimodal Scale', subtitle: 'Text, Image, Video & Multilingual ASR' },
  { title: 'Benchmark QA', subtitle: 'Rubric-Calibrated Human Audits' },
];

export type DomainKey = 'rlhf' | 'eval' | 'multimodal' | 'research';

export interface DomainInfo {
  key: DomainKey;
  tabLabel: string;
  title: string;
  desc: string;
  tasks: readonly { name: string; tag: string }[];
}

export const DOMAIN_TABS: readonly DomainInfo[] = [
  {
    key: 'rlhf',
    tabLabel: 'RLHF & SFT',
    title: 'RLHF & Supervised Fine-Tuning',
    desc: 'Structured preference ranking, golden prompt authoring, and multi-turn trajectory verification.',
    tasks: [
      { name: 'Preference Ranking (A/B)', tag: 'Human Judge' },
      { name: 'Golden Reasoning Traces', tag: 'SFT Data' },
      { name: 'Policy & Safety Alignment', tag: 'Rubric QA' },
    ],
  },
  {
    key: 'eval',
    tabLabel: 'Model Eval',
    title: 'AI Model Evaluation & Benchmarking',
    desc: 'Rigorous factuality, instruction-following, and response quality scoring across model releases.',
    tasks: [
      { name: 'Factuality & Hallucination Audit', tag: 'Verification' },
      { name: 'Multi-Criteria Rubric Grading', tag: 'Calibration' },
      { name: 'Regression Benchmark Checks', tag: 'Pre-Release' },
    ],
  },
  {
    key: 'multimodal',
    tabLabel: 'Multimodal',
    title: 'Vision, Audio & Multilingual Data',
    desc: 'Image/video assessment alongside speech collection and verbatim transcription across languages.',
    tasks: [
      { name: 'Image & Video Prompt Alignment', tag: 'Multimodal' },
      { name: 'Clean Audio & Verbatim ASR', tag: 'Hindi / English+' },
      { name: 'Structured Entity Labelling', tag: 'Taxonomy' },
    ],
  },
  {
    key: 'research',
    tabLabel: 'Research & QA',
    title: 'Software & AI Research Workflows',
    desc: 'Code review, technical reasoning validation, and QA workflows executed by vetted specialists.',
    tasks: [
      { name: 'Code Generation & Bug Checks', tag: 'Engineering' },
      { name: 'Edge-Case Stress Testing', tag: 'AI QA' },
      { name: 'Research Synthesis & Verification', tag: 'Analysis' },
    ],
  },
];

export type CapabilityCategory = 'all' | 'alignment' | 'multimodal' | 'engineering';

export const CAPABILITY_FILTERS: readonly { key: CapabilityCategory; label: string }[] = [
  { key: 'all', label: 'All Capabilities (7)' },
  { key: 'alignment', label: 'LLM & Alignment' },
  { key: 'multimodal', label: 'Vision & Audio' },
  { key: 'engineering', label: 'QA & Research' },
];

export interface CapabilityItem {
  num: string;
  tag: string;
  category: Exclude<CapabilityCategory, 'all'>;
  title: string;
  description: string;
  wide?: boolean;
}

export const CAPABILITIES: readonly CapabilityItem[] = [
  {
    num: '01',
    tag: 'Alignment',
    category: 'alignment',
    title: 'AI Model Evaluation & Response Assessment',
    description:
      'Side-by-side response ranking, rubric-based accuracy scoring, hallucination detection, tone calibration, and safety verification for production LLMs.',
  },
  {
    num: '02',
    tag: 'Training Data',
    category: 'alignment',
    title: 'RLHF & Supervised Fine-Tuning (SFT)',
    description:
      'High-signal prompt creation, multi-turn preference comparisons, golden completions, and structured reasoning traces crafted by trained specialists.',
  },
  {
    num: '03',
    tag: 'Curation',
    category: 'alignment',
    title: 'Data Annotation & Labelling',
    description:
      'Taxonomy classification, entity extraction, intent tagging, sentiment structuring, and domain-specific dataset preparation with strict consistency checks.',
  },
  {
    num: '04',
    tag: 'Vision',
    category: 'multimodal',
    title: 'Image & Video Evaluation',
    description:
      'Frame-level visual verification, multimodal prompt-output grading, aesthetic/realism assessment, and visual grounding validation.',
  },
  {
    num: '05',
    tag: 'Speech & ASR',
    category: 'multimodal',
    title: 'Audio Recording & Transcription',
    description:
      'Clean speech collection, verbatim and time-aligned transcription, speaker labelling, and multilingual evaluation across English and Indian languages.',
  },
  {
    num: '06',
    tag: 'Verification',
    category: 'engineering',
    title: 'AI Quality Assurance & Benchmarking',
    description:
      'Structured test suites, edge-case probing, regression audits, and human-verified benchmark scoring before model releases.',
  },
  {
    num: '07',
    tag: 'Technical',
    category: 'engineering',
    title: 'Software & AI-Related Research Tasks',
    description:
      'Code-generation review, repository-level debugging validation, technical documentation analysis, and structured research workflows executed by vetted technical contributors.',
    wide: true,
  },
];

export const DELIVERY_STEPS: readonly { index: string; title: string; description: string }[] = [
  {
    index: '01',
    title: 'Rubric & Taxonomy Design',
    description:
      'Translate model objectives into crisp annotation schemas, edge-case rules, and measurable grading criteria.',
  },
  {
    index: '02',
    title: 'Specialist Matching',
    description:
      'Assemble domain-aligned contributors across language, analytical research, multimodal, and software workflows.',
  },
  {
    index: '03',
    title: 'Calibration & Pilot Runs',
    description:
      'Run baseline calibration tasks and consensus checks before scaling full production annotation queues.',
  },
  {
    index: '04',
    title: 'Human-in-the-Loop Execution',
    description:
      'Continuous production delivery across preference ranking, SFT authoring, transcription, and model stress-testing.',
  },
  {
    index: '05',
    title: 'Multi-Layer Quality Audits',
    description:
      'Inter-annotator agreement checks, golden-set spot audits, and real-time feedback loops to maintain precision.',
  },
  {
    index: '06',
    title: 'Scalable Capacity',
    description:
      'Expand seamlessly across new project waves, languages, and specialized AI benchmarks as client needs grow.',
  },
];

export const ROADMAP_PHASES: readonly {
  badge: string;
  title: string;
  bullets: readonly string[];
}[] = [
  {
    badge: 'Phase 1 · Active',
    title: 'Multi-Platform Evaluation Hubs',
    bullets: [
      'Dedicated human evaluation pods for leading AI platforms',
      'Structured RLHF preference & SFT dataset pipelines',
      'Fast-turnaround AI QA & release benchmarking',
    ],
  },
  {
    badge: 'Phase 2 · Scaling',
    title: 'Multilingual & Domain Verticals',
    bullets: [
      'Indic & global language ASR, speech, and text evaluation',
      'Specialized STEM, software engineering, and code-review cohorts',
      'Multimodal image and video reasoning benchmarks',
    ],
  },
  {
    badge: 'Phase 3 · Long-Term',
    title: 'Direct AI Lab & Enterprise Partnerships',
    bullets: [
      'Custom evaluation harnesses tailored to client model stacks',
      'Long-term managed workforce capacity across multiple projects',
      'Continuous domain-expert red-teaming and alignment audits',
    ],
  },
];

export const CONTRIBUTE_PILLS: readonly { title: string; subtitle: string }[] = [
  { title: 'Evaluation & RLHF', subtitle: 'Response ranking, rubric grading & SFT' },
  { title: 'Multimodal & Audio', subtitle: 'Image, video & multilingual transcription' },
  { title: 'Code & Research', subtitle: 'Software verification & AI benchmarking' },
  { title: 'Quick Registration', subtitle: '3 short sections + optional PDF resume' },
];
