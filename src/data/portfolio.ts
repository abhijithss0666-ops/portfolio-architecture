export type ProjectCategory = 'AI Systems' | 'Web Apps' | 'Concept Labs';

export type ProjectFilter = 'All' | ProjectCategory;

export type ProjectStatus = 'In Build' | 'Architecture Draft' | 'Planned Q2' | 'Concept';

export type MockupVariant = 'pipeline' | 'workspace' | 'telemetry' | 'archive';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export interface StackItem {
  label: string;
  track: 'Core' | 'Active' | 'Learning';
}

export interface Capability {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  stack: string[];
  focusLabel: string;
}

export interface RoadmapMilestone {
  phase: string;
  label: string;
  done: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  timeline: string;
  mockup: MockupVariant;
  summary: string;
  architectureNote: string;
  problemStatement: string;
  systemHighlights: string[];
  tech: string[];
  milestones: RoadmapMilestone[];
  repoNote: string;
}

export interface BuildLogEntry {
  id: string;
  date: string;
  tag: string;
  message: string;
}

export interface IntroPillar {
  index: string;
  label: string;
  value: string;
}

export interface PortfolioData {
  owner: {
    name: string;
    shortName: string;
    role: string;
    tagline: string;
    email: string;
    location: string;
    timezone: string;
    availability: string;
    availabilityDetail: string;
    edition: string;
    year: number;
  };
  navigation: NavItem[];
  intro: {
    eyebrow: string;
    heading: string;
    statement: string;
    secondary: string;
    pillars: IntroPillar[];
  };
  stackRows: {
    primary: StackItem[];
    secondary: StackItem[];
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    note: string;
    items: Capability[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    note: string;
    filters: ProjectFilter[];
    items: ProjectItem[];
  };
  interlude: {
    eyebrow: string;
    heading: string;
    subline: string;
    buildLogs: BuildLogEntry[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    statusLabel: string;
    responseWindow: string;
    socials: { label: string; href: string; note: string }[];
  };
}

/**
 * Centralized portfolio content.
 * Edit this file to update copy, swap roadmap items for shipped projects,
 * or add new capabilities without touching any layout component.
 */
export const PORTFOLIO_DATA: PortfolioData = {
  owner: {
    name: 'Abhijith.S.S',
    shortName: 'ABHIJITH.S.S',
    role: 'AI Architect',
    tagline: 'Designing practical AI systems, sharp interfaces, and reliable software.',
    email: 'abhijithss0666@gmail.com',
    location: 'Kerala, India',
    timezone: 'IST (UTC+5:30)',
    availability: 'Open for Collaborations',
    availabilityDetail: 'Early builds, AI engineering internships, and focused frontend/system projects.',
    edition: 'INDEX 2026',
    year: 2026,
  },
  navigation: [
    { id: 'about', label: 'About', href: '#about', index: '01' },
    { id: 'capabilities', label: 'Capabilities', href: '#capabilities', index: '02' },
    { id: 'roadmap', label: 'Roadmap', href: '#roadmap', index: '03' },
    { id: 'lab', label: 'Lab', href: '#lab', index: '04' },
    { id: 'contact', label: 'Contact', href: '#contact', index: '05' },
  ],
  intro: {
    eyebrow: '01 / PHILOSOPHY',
    heading: 'Intro',
    statement:
      'I build calm, high-signal software where applied AI meets disciplined engineering. Every model call, API contract, and pixel exists to make complex workflows feel effortless and dependable.',
    secondary:
      'Currently focused on mastering end-to-end AI architecture—from structured data pipelines and retrieval engines to fast, mobile-first TypeScript interfaces. This portfolio documents both the foundation and the roadmap ahead honestly.',
    pillars: [
      { index: '01', label: 'DISCIPLINE', value: 'Practical AI Systems' },
      { index: '02', label: 'INTERFACE', value: 'Editorial Precision' },
      { index: '03', label: 'ENGINEERING', value: 'Shipped & Measurable' },
      { index: '04', label: 'MODE', value: 'Building In Public' },
    ],
  },
  stackRows: {
    primary: [
      { label: 'Python', track: 'Core' },
      { label: 'TypeScript', track: 'Core' },
      { label: 'React', track: 'Core' },
      { label: 'PyTorch', track: 'Active' },
      { label: 'FastAPI', track: 'Active' },
      { label: 'Docker', track: 'Active' },
      { label: 'SQL', track: 'Core' },
      { label: 'Git', track: 'Core' },
    ],
    secondary: [
      { label: 'Tailwind CSS', track: 'Core' },
      { label: 'PostgreSQL', track: 'Active' },
      { label: 'RAG Pipelines', track: 'Learning' },
      { label: 'Vector DBs', track: 'Learning' },
      { label: 'System Design', track: 'Active' },
      { label: 'REST APIs', track: 'Core' },
      { label: 'Linux CLI', track: 'Active' },
      { label: 'Prompt Evals', track: 'Learning' },
    ],
  },
  capabilities: {
    eyebrow: '02 / WHAT WE CAN DO',
    heading: 'Capabilities',
    note: 'Tap or press Enter on any row to expand scope, engineering approach, and core stack.',
    items: [
      {
        id: 'ai-systems',
        index: '01',
        title: 'AI System Architecture',
        summary: 'Structuring LLM workflows, retrieval pipelines, and tool-calling flows with clear guardrails.',
        details:
          'Rather than wrapping prompts in fragile scripts, I map inputs, retrieval boundaries, fallback paths, and evaluation checks so AI features stay predictable as usage grows.',
        deliverables: [
          'End-to-end RAG architecture diagrams',
          'Prompt & structured-output schemas',
          'Latency, token, and error-budget planning',
        ],
        stack: ['Python', 'PyTorch', 'FastAPI', 'Vector DBs'],
        focusLabel: 'SYSTEM DESIGN',
      },
      {
        id: 'web-interfaces',
        index: '02',
        title: 'Editorial Web Interfaces',
        summary: 'Mobile-first React and TypeScript applications built for speed, clarity, and tactile motion.',
        details:
          'Focused on crisp visual hierarchy, accessible keyboard flows, fluid clamp() typography, and 60fps transitions that hold up from 320px phones to ultrawide displays.',
        deliverables: [
          'Responsive single-page & app layouts',
          'Accessible interactive drawers & filters',
          'Motion systems respecting reduced motion',
        ],
        stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        focusLabel: 'FRONTEND',
      },
      {
        id: 'api-backends',
        index: '03',
        title: 'API & Data Foundations',
        summary: 'Clean FastAPI services, relational schemas, and reproducible container environments.',
        details:
          'Designing typed API contracts, disciplined SQL modeling, and Dockerized local setups that make projects easy to test, hand off, and deploy reliably.',
        deliverables: [
          'Typed REST endpoints & OpenAPI specs',
          'Normalized SQL / PostgreSQL schemas',
          'Docker Compose dev environments',
        ],
        stack: ['FastAPI', 'SQL', 'PostgreSQL', 'Docker'],
        focusLabel: 'BACKEND',
      },
      {
        id: 'evaluation',
        index: '04',
        title: 'Evaluation & Reliability',
        summary: 'Lightweight harnesses to benchmark accuracy, grounding, and failure modes early.',
        details:
          'Good AI engineering replaces guesswork with repeatable test sets. I focus on logging traces, checking groundedness, and catching regressions before shipping.',
        deliverables: [
          'Golden-dataset test matrices',
          'Automated response validation checks',
          'Structured failure-mode audit notes',
        ],
        stack: ['Python', 'Prompt Evals', 'Git', 'PyTorch'],
        focusLabel: 'QUALITY',
      },
      {
        id: 'prototyping',
        index: '05',
        title: 'Rapid Concept Labs',
        summary: 'Turning raw product hypotheses into clean clickable prototypes and technical briefs.',
        details:
          'When an idea is still taking shape, I pair fast UI mockups with honest feasibility notes—helping validate what deserves full engineering investment.',
        deliverables: [
          'Interactive wireframe prototypes',
          'Technical spike documentation',
          'Phased MVP build roadmaps',
        ],
        stack: ['TypeScript', 'React', 'REST APIs', 'Linux CLI'],
        focusLabel: 'PROTOTYPING',
      },
    ],
  },
  projects: {
    eyebrow: '03 / FUTURE & ROADMAP SLOTS',
    heading: 'Featured Work',
    note: 'Transparent roadmap showcase. Each slot represents an active build or architecture draft—no fabricated case studies.',
    filters: ['All', 'AI Systems', 'Web Apps', 'Concept Labs'],
    items: [
      {
        id: 'nexus-rag',
        index: '01',
        title: 'SignalRAG Engine',
        subtitle: 'Citation-first local document retrieval pipeline',
        category: 'AI Systems',
        status: 'In Build',
        timeline: 'Q1 2027',
        mockup: 'pipeline',
        summary:
          'A modular retrieval system engineered to ingest technical PDFs and Markdown notes, index semantic chunks, and return strictly cited answers with low hallucination drift.',
        architectureNote:
          'Two-stage retrieval (BM25 lexical + dense embeddings) feeding a re-ranker before grounded synthesis. Every claim maps back to a verifiable chunk ID and page span.',
        problemStatement:
          'Generic chat-with-docs demos drop exact technical context and fail silently when source files conflict.',
        systemHighlights: [
          'Hybrid lexical + vector chunk retrieval pipeline',
          'Deterministic source citation & span verification',
          'FastAPI streaming endpoint with token telemetry',
        ],
        tech: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
        milestones: [
          { phase: 'M1', label: 'Document parser & chunker', done: true },
          { phase: 'M2', label: 'Hybrid search index & API', done: false },
          { phase: 'M3', label: 'Evaluation harness & minimal UI', done: false },
        ],
        repoNote: 'Repository opens after M2 benchmark passes.',
      },
      {
        id: 'pulse-console',
        index: '02',
        title: 'EvalBench Studio',
        subtitle: 'Minimal workspace for LLM prompt & regression tests',
        category: 'Web Apps',
        status: 'Architecture Draft',
        timeline: 'Q2 2027',
        mockup: 'telemetry',
        summary:
          'A focused dark-mode dashboard for comparing prompt revisions, tracking JSON-schema pass rates, and inspecting latency distributions across model checkpoints.',
        architectureNote:
          'React + TypeScript client powered by a lightweight SQLite/PostgreSQL run store. Designed for keyboard-first triage and side-by-side diff inspection.',
        problemStatement:
          'Prompt tweaks often ship on vibes alone without tracking regressions across edge-case inputs.',
        systemHighlights: [
          'Side-by-side output diff matrix with pass/fail flags',
          'P50 / P95 latency and token cost tracking cards',
          'Shareable immutable JSON evaluation snapshots',
        ],
        tech: ['React', 'TypeScript', 'Tailwind CSS', 'SQL'],
        milestones: [
          { phase: 'M1', label: 'Data schema & wireframe spec', done: true },
          { phase: 'M2', label: 'Runner CLI & diff visualizer', done: false },
          { phase: 'M3', label: 'Hosted demo with sample suite', done: false },
        ],
        repoNote: 'Schema specification currently in draft.',
      },
      {
        id: 'atlas-notes',
        index: '03',
        title: 'Architect Brief OS',
        subtitle: 'Structured technical spec & system-decision log',
        category: 'Web Apps',
        status: 'Planned Q2',
        timeline: 'Q2 2027',
        mockup: 'workspace',
        summary:
          'A distraction-free web app for writing Architecture Decision Records (ADRs), linking diagrams to assumptions, and generating concise review summaries.',
        architectureNote:
          'Local-first Markdown storage with optional AI-assisted critique pass that flags missing failure modes, security assumptions, or ambiguous ownership.',
        problemStatement:
          'Important architectural trade-offs get buried inside chat threads instead of living as searchable specs.',
        systemHighlights: [
          'Mobile-friendly split Markdown & outline editor',
          'Status badges for Proposed, Accepted, and Superseded',
          'Zero-bloat export to clean repository docs',
        ],
        tech: ['TypeScript', 'React', 'FastAPI', 'Git'],
        milestones: [
          { phase: 'M1', label: 'ADR template & UX flow', done: false },
          { phase: 'M2', label: 'Local storage & sync layer', done: false },
          { phase: 'M3', label: 'AI trade-off checklist helper', done: false },
        ],
        repoNote: 'Scheduled after SignalRAG Engine MVP.',
      },
      {
        id: 'latent-lab',
        index: '04',
        title: 'Field & Matrix Lab',
        subtitle: 'Interactive canvas experiments in generative typography',
        category: 'Concept Labs',
        status: 'Concept',
        timeline: 'Ongoing',
        mockup: 'archive',
        summary:
          'A sandbox of lightweight browser sketches exploring dot-matrix waveforms, scroll-coupled particle fields, and motion ergonomics for low-power mobile GPUs.',
        architectureNote:
          'Pure HTML5 Canvas 2D and requestAnimationFrame loops tuned with automatic DPR capping, viewport intersection pausing, and reduced-motion fallbacks.',
        problemStatement:
          'High-contrast editorial sites often sacrifice mobile frame rates by overusing heavy WebGL shaders.',
        systemHighlights: [
          'Adaptive particle density across mobile & desktop',
          'Intersection-observer idle throttling offscreen',
          'Zero external physics bundle overhead',
        ],
        tech: ['TypeScript', 'Canvas 2D', 'Framer Motion', 'Tailwind CSS'],
        milestones: [
          { phase: 'M1', label: 'Hero particle dissolve prototype', done: true },
          { phase: 'M2', label: 'Touch-ripple matrix wave block', done: true },
          { phase: 'M3', label: 'Public sketch index & controls', done: false },
        ],
        repoNote: 'Live hero & interlude engines in this site power Lab v0.1.',
      },
    ],
  },
  interlude: {
    eyebrow: '04 / INTERACTIVE LAB',
    heading: 'AI That Ships',
    subline: 'Move across the field on desktop or tap anywhere on mobile to ripple the signal grid.',
    buildLogs: [
      {
        id: 'log-01',
        date: '2026.12.31',
        tag: 'SITE',
        message: 'Deployed v1.0 portfolio architecture with centralized src/data/portfolio.ts schema.',
      },
      {
        id: 'log-02',
        date: '2026.12.18',
        tag: 'RAG',
        message: 'Benchmarking chunk-overlap ratios (12% vs 20%) for technical PDF ingestion.',
      },
      {
        id: 'log-03',
        date: '2026.12.04',
        tag: 'MOTION',
        message: 'Added automatic mobile particle downgrade to preserve 60fps on touch viewports.',
      },
      {
        id: 'log-04',
        date: '2026.11.21',
        tag: 'STUDY',
        message: 'Documented FastAPI async worker patterns and structured Pydantic validation.',
      },
    ],
  },
  contact: {
    eyebrow: '05 / INITIATE CONTACT',
    heading: "Let's Build Intelligent Systems",
    description:
      'Have an early AI system to architect, a clean product interface to ship, or an engineering team looking for a sharp builder? Reach out directly.',
    statusLabel: 'STATUS: AVAILABLE',
    responseWindow: 'Usually replies within 24–48 hrs',
    socials: [
      { label: 'GitHub', href: 'https://github.com', note: 'Update with your handle' },
      { label: 'LinkedIn', href: 'https://linkedin.com', note: 'Update with your profile' },
      { label: 'X / Twitter', href: 'https://x.com', note: 'Update with your handle' },
    ],
  },
};
