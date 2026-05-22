export interface ProjectData {
  slug: string;
  num: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  features: { num: string; title: string; desc: string }[];
  tech: string[];
  images: { src: string; alt: string }[];
  accentColor: string;
}

const BASE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F';

const Q = '&w=1280&q=85';

export const PROJECTS: ProjectData[] = [
  /* ── 01 ─────────────────────────────────────────────────────────────── */
  {
    slug: 'artificial-management',
    num: '01',
    name: 'Artificial Management',
    category: 'Multi-Agent System',
    tagline:
      'A 10-agent enterprise AI operating system — formally specced like a Fortune 500 executive team, connected via 6 MCP servers, with a cron-driven weekly briefing delivered to Gmail every Friday.',
    description:
      'Ten agents. Eight production skills. Six live integrations. Every agent in Artificial Management carries a formal spec — purpose, I/O contracts, tool dependencies, escalation paths — and no agent goes undocumented. The system runs itself: a cron-triggered cloud routine fires every Friday, audits the project, writes an executive summary, and delivers it to Gmail without a single manual step.',
    githubUrl: 'https://github.com/evanderpool/artificial-management',
    features: [
      {
        num: '01',
        title: 'Formal Agent Specs',
        desc: 'Each of the 10 agents is defined with purpose, I/O contracts, tool dependencies, and escalation paths. No undocumented agents — ever. Governance baked into the architecture from day one.',
      },
      {
        num: '02',
        title: 'Eight Production Skills',
        desc: 'Chief of Staff, Project Manager, Data Integrity, Change Management, Cost Tracking, Documentation, Weekly Briefing, and Work Session to Docs — each reads from a shared source of truth and writes structured outputs to versioned files.',
      },
      {
        num: '03',
        title: 'Zero-Touch Weekly Briefing',
        desc: 'A cron-triggered cloud routine fires every Friday. It audits the system, generates a formatted executive summary, and delivers a Gmail draft to the inbox — a recurring manual task, fully automated.',
      },
      {
        num: '04',
        title: 'Data Integrity Engine',
        desc: 'Audits 52 source files with confidence scoring (0–100), flags conflicts between registries and specs, and produced 18 corrections on the first run. Evaluation-driven reliability at the system level.',
      },
      {
        num: '05',
        title: 'Six MCP Integrations',
        desc: 'GitHub (22 tools), Filesystem (14 tools), Gmail, Google Calendar, Google Drive, and Microsoft 365 — all connected via Model Context Protocol with secure credential storage and scoped access.',
      },
    ],
    tech: [
      'Claude Code', 'Anthropic Claude API', 'Python',
      'Model Context Protocol', 'GitHub MCP', 'Gmail MCP',
      'Google Calendar MCP', 'Google Drive MCP', 'Microsoft 365 MCP',
      'Google Workspace', 'Node.js', 'Git',
    ],
    images: [
      { src: `${BASE}hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png${Q}`, alt: 'Artificial Management system overview' },
      { src: `${BASE}hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png${Q}`, alt: 'Agent architecture diagram' },
      { src: `${BASE}hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png${Q}`, alt: 'MCP integration view' },
    ],
    accentColor: '#7621B0',
  },

  /* ── 02 ─────────────────────────────────────────────────────────────── */
  {
    slug: 'rag-knowledge-base',
    num: '02',
    name: 'RAG Knowledge Base',
    category: 'LLM · Vector Search',
    tagline:
      'A production RAG pipeline — PDF ingestion to LLM-grounded answers with source citations — deployed live on HuggingFace Spaces.',
    description:
      'Built the full stack: PyMuPDF extraction, 1,000-character recursive chunking with file-hash deduplication, all-MiniLM-L6-v2 embeddings in ChromaDB, semantic retrieval, and Groq/Llama 3.3 70B answer generation with citation-aware prompting. One shared pipeline drives both a developer CLI and a Streamlit web UI — and the whole thing runs live on HuggingFace Spaces, open to anyone.',
    githubUrl: 'https://github.com/evanderpool',
    liveUrl: 'https://huggingface.co/spaces/evanderpool/rag-knowledge-base',
    features: [
      {
        num: '01',
        title: 'Ingestion Pipeline',
        desc: 'PyMuPDF extraction, 1,000-character recursive chunking with 150-character overlap, and file-hash deduplication — documents ingest once, cleanly, without flooding the context window.',
      },
      {
        num: '02',
        title: 'Semantic Vector Search',
        desc: 'HuggingFace all-MiniLM-L6-v2 embeddings stored in ChromaDB surface the most relevant chunks per query — semantic meaning, not keyword frequency.',
      },
      {
        num: '03',
        title: 'Grounded Answers + Citations',
        desc: 'Groq API with Llama 3.3 70B and citation-aware prompting ties every answer to retrieved chunks from the vector store — not from model memory.',
      },
      {
        num: '04',
        title: 'CLI + Web UI',
        desc: 'One shared core pipeline powers a developer CLI for retrieval score inspection and a Streamlit web UI where non-technical users upload documents and ask questions.',
      },
      {
        num: '05',
        title: 'Live on HuggingFace Spaces',
        desc: 'Publicly deployed and open to inspect — a real production demo, not a localhost screenshot. Upload a PDF and see the full pipeline run.',
      },
    ],
    tech: [
      'Python', 'FastAPI', 'ChromaDB', 'HuggingFace Transformers',
      'all-MiniLM-L6-v2', 'Groq API', 'Llama 3.3 70B', 'PyMuPDF',
      'Streamlit', 'SQLite', 'HuggingFace Spaces',
    ],
    images: [
      { src: `${BASE}hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png${Q}`, alt: 'RAG pipeline overview' },
      { src: `${BASE}hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png${Q}`, alt: 'Vector search results' },
      { src: `${BASE}hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png${Q}`, alt: 'Streamlit web UI' },
    ],
    accentColor: '#00B6A8',
  },

  /* ── 03 ─────────────────────────────────────────────────────────────── */
  {
    slug: 'ai-research-workflow',
    num: '03',
    name: 'AI Research Workflow',
    category: 'LangGraph · Agents',
    tagline:
      'A LangGraph multi-agent system where a Planner, parallel Researchers, and a Synthesizer turn one question into a structured research report — streamed live to the UI.',
    description:
      'Uses LangGraph\'s stateful graph with the Send API fan-out pattern. A Planner agent extracts typed sub-questions via structured Pydantic output, parallel Researcher nodes hit Tavily simultaneously with race-condition-safe state accumulation, and a Synthesizer assembles everything into a clean markdown report. Every agent step streams live to a Streamlit UI as it runs.',
    githubUrl: 'https://github.com/evanderpool/langchain-research-agent',
    features: [
      {
        num: '01',
        title: 'Parallel Research Fan-Out',
        desc: 'LangGraph\'s Send API dispatches each sub-question to an independent Researcher node simultaneously — research runs in parallel, not in a queue.',
      },
      {
        num: '02',
        title: 'Race-Condition-Safe State',
        desc: 'Annotated[list, operator.add] reducers let parallel nodes write independently and merge without conflicts — production-safe state management for concurrent agents.',
      },
      {
        num: '03',
        title: 'Typed Structured Output',
        desc: 'ChatAnthropic.with_structured_output(Pydantic) gives the Planner validated, well-typed sub-questions — no regex, no brittle prompt parsing.',
      },
      {
        num: '04',
        title: 'Live Streaming UI',
        desc: 'graph.stream() with stream_mode="updates" pushes each agent step to a Streamlit UI in real time. You watch the system think.',
      },
      {
        num: '05',
        title: 'Synthesized Report Output',
        desc: 'The Synthesizer aggregates all Researcher findings into a formatted markdown report — clean, structured, and ready to use without post-processing.',
      },
    ],
    tech: [
      'LangGraph', 'LangChain', 'LangChain-Anthropic',
      'Claude Haiku', 'Tavily Search', 'Pydantic',
      'Streamlit', 'Python 3.12',
    ],
    images: [
      { src: `${BASE}hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png${Q}`, alt: 'Research workflow diagram' },
      { src: `${BASE}hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png${Q}`, alt: 'Agent execution graph' },
      { src: `${BASE}hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png${Q}`, alt: 'Synthesized report output' },
    ],
    accentColor: '#BE4C00',
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
