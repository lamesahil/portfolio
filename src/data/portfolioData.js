export const EASE_OUT_CUBIC = [0.22, 1, 0.36, 1];

export const PROFILE = {
  brand: 'SAHIL.TIWARI // 2026',
  name: 'SAHIL TIWARI',
  handle: 'lamesahil',
  email: 'iamsahilt20@gmail.com',
  mailtoHref:
    'mailto:iamsahilt20@gmail.com?subject=Internship%20Opportunity%20%E2%80%94%20Sahil%20Tiwari',
  resumeHref: '/Sahil_Tiwari_Resume.pdf',
  resumeDownloadName: 'Sahil_Tiwari_Resume.pdf',
  location: 'Thane / Mumbai, India',
  shortLocation: 'Mumbai, IN',
  github: 'https://github.com/lamesahil',
  blog: 'https://sahillog.me',
  microBadge:
    '[ B.E. IT @ TCET MUMBAI • 9.11 CGPA (3-Sem Avg) • OPEN TO SWE / AI INTERNSHIPS ]',
  dossierCaption:
    'FIG 01. SAHIL TIWARI // THANE - MUMBAI, IN [19.2183° N, 72.9781° E]',
};

export const HERO_HEADLINES = [
  'ENGINEER BY DEGREE.',
  'BUILDER BY OBSESSION.',
  'SHIPPING AI BY FORCE.',
];

export const STATS = [
  { value: '9.11 / 10', label: 'ALL 3 SEM AVG CGPA (B.E. IT @ TCET)' },
  { value: '#6 TOP 10', label: 'ORCHESTRATE AI CHALLENGE (98/100)' },
  { value: '7+ LIVE', label: 'SHIPPED FULL-STACK & AI PRODUCTS' },
];

export const PROJECT_CATEGORIES = [
  'ALL',
  'AGENTIC AI',
  'FULL-STACK & SECURITY',
  'SYSTEMS & GEO',
];

export const FEATURED_PROJECTS = [
  {
    id: 'gitsuture',
    index: '01',
    superLabel: '01 // MY PROUDEST BUILD',
    title: 'GitSuture',
    meta: 'Agentic AI • Babel AST • Docker',
    categories: ['AGENTIC AI'],
    badge: '#6 OVERALL • 98/100',
    pitch: 'Autonomous GitHub PR reviewer & self-healing bug fixer',
    details:
      'Ranked #6 Overall (Top 10) with a 98/100 score and 30/30 in AI Depth at ORCHESTRATE — The AI Build Challenge (7,798 LOC). Combines Babel AST pruning, Google Gemini API, and isolated Docker sandboxes to detect, patch, and verify bugs automatically.',
    stack: ['Babel AST', 'Google Gemini API', 'Docker', 'Node.js', 'GitHub'],
    links: [
      {
        label: 'GITHUB REPO',
        href: 'https://github.com/lamesahil/gitsuture-ai',
        primary: true,
      },
    ],
    diagramType: 'gitsuture',
    caseStudy: {
      metrics: ['98/100 Score', '#6 Overall (Top 10)', '30/30 AI Depth', '7,798 LOC'],
      problem:
        'LLM code reviewers hallucinate fixes or choke on massive PR diffs when fed unstructured repository context.',
      pipeline: [
        'GitHub Webhook',
        'Babel AST Context Pruning',
        'Google Gemini Patch Synthesizer',
        'Isolated Docker Sandbox Verification',
        'Auto-PR Comment / Commit',
      ],
      decisions:
        'Deterministic AST slicing reduced token bloat while isolated Docker containers guaranteed zero untrusted code execution on host.',
    },
  },
  {
    id: 'incident-pulse',
    index: '02',
    superLabel: '02 // CODESTORM HACKATHON (IGDTUW) • SOLO BUILD',
    title: 'Incident Pulse',
    meta: 'Full-Stack • WebSockets • Serverpod Cloud',
    categories: ['FULL-STACK & SECURITY', 'SYSTEMS & GEO'],
    badge: 'CODESTORM HACKATHON (IGDTUW) • SOLO BUILD',
    pitch:
      'Real-time incident & service status command center with live WebSocket streaming and one-click automated post-mortem reports.',
    details:
      'Full-stack incident command center engineered on Serverpod 4.2.0, Dart 3.14.4, Flutter Web 3.50.4, and PostgreSQL with persistent live streaming and zero-login interactive demo sandboxing.',
    highlights: [
      'Real-Time WebSocket Streaming via PulseStreamEndpoint (MessageScope.auto) with auto-reconnect indicator',
      'One-Click Post-Mortem Generator compiling severity, MTTR & StatusUpdate timelines from PostgreSQL into Markdown',
      'Interactive Guest Demo Mode ("Simulate Outage" / "Resolve") guarded by 60/min token-bucket rate limiting & idempotency',
      'Obsidian Terminal UI with slashed-zero monospace metrics, shimmer skeletons & embedded 45–60s walkthrough demo',
    ],
    stack: [
      'Serverpod 4.2.0',
      'Dart 3.14.4',
      'Flutter Web 3.50.4',
      'PostgreSQL',
      'WebSockets',
      'Serverpod Cloud',
    ],
    links: [
      {
        label: 'LAUNCH LIVE APP',
        href: 'https://incident-pulse-cs.serverpod.space/',
        primary: true,
      },
      {
        label: 'GITHUB REPO',
        href: 'https://github.com/lamesahil/incident-pulse',
        primary: false,
      },
    ],
    diagramType: 'incident-pulse',
    caseStudy: {
      metrics: [
        'Serverpod 4.2.0 + Dart 3.14.4',
        'Flutter Web 3.50.4',
        '60 Actions/Min Token Bucket',
        'Live Serverpod Cloud',
      ],
      problem:
        'Incident teams lose critical minutes refreshing static status dashboards, coordinating manual outage updates, and assembling post-mortem timelines across scattered database logs.',
      pipeline: [
        'Flutter Web Client (Obsidian Terminal UI)',
        'PulseStreamEndpoint WebSockets (session.messages + MessageScope.auto)',
        'Serverpod 4.2.0 + Relic Backend (Idempotency & Token-Bucket Rate Limiter)',
        'PostgreSQL Cloud (Services, Incidents & StatusUpdate Timelines)',
        'One-Click Automated Markdown Post-Mortem Compiler',
      ],
      decisions:
        'Chose Serverpod 4.2.0 built-in WebSocket message streams over polling for sub-second multi-client sync, compiled Markdown post-mortems deterministically from PostgreSQL without external API keys, and locked down Guest Demo mutations with per-session 60/min token-bucket rate limiting plus soft-locked core services.',
      architectureHighlights: [
        {
          title: 'Real-Time WebSocket Streaming',
          detail:
            'Live incident & status updates pushed across connected clients via PulseStreamEndpoint (session.messages with MessageScope.auto), no page refresh needed, plus auto-reconnect indicator.',
        },
        {
          title: 'One-Click Post-Mortem Generator',
          detail:
            'Compiles severity, affected services, MTTR/duration, and chronological StatusUpdate timelines straight from PostgreSQL into copyable Markdown reports (zero external API keys).',
        },
        {
          title: 'Interactive Guest Demo Mode',
          detail:
            'Zero-login sandbox with "Simulate Outage" and one-click "Resolve", protected by per-session token-bucket rate limiting (60 actions/min), idempotency checks, and soft-locked core services.',
        },
        {
          title: 'Obsidian Terminal UI',
          detail:
            'Command-center layout with slashed-zero monospace metrics, shimmer skeleton loaders, visible keyboard focus rings, responsive design, and an embedded 45–60s walkthrough demo video in the left sidebar.',
        },
      ],
    },
  },
  {
    id: 'reverse-eng',
    index: '03',
    superLabel: '03 // THE SECOND-BORN STAR',
    title: 'REVERSE.ENG',
    meta: 'RAG • pgvector • Full-Stack',
    categories: ['AGENTIC AI', 'FULL-STACK & SECURITY'],
    badge: 'VECTOR RAG ENGINE',
    pitch: 'Agentic AI codebase exploration and architectural chat engine',
    details:
      'Built with React, Node.js, Express, Supabase (pgvector), Clerk Auth, and Gemini API to index repositories and answer deep structural queries.',
    stack: ['React', 'Node.js', 'Express', 'Supabase pgvector', 'Clerk', 'Gemini API'],
    links: [
      { label: 'GITHUB PROFILE', href: 'https://github.com/lamesahil', primary: true },
    ],
    diagramType: 'reverse',
    caseStudy: {
      metrics: ['pgvector Semantic Index', 'Clerk Auth', 'MERN + Supabase'],
      problem:
        'Onboarding onto unfamiliar multi-file codebases takes hours of manual grep and fragile symbol tracing.',
      pipeline: [
        'Repo Ingestion',
        'Semantic Chunking',
        'Supabase (pgvector) Index',
        'Express/Node RAG Orchestrator',
        'Gemini Architectural Chat UI (Clerk Auth)',
      ],
      decisions:
        'Combined file-level semantic chunking with pgvector cosine retrieval and strict Clerk session isolation so architectural answers cite concrete source modules.',
    },
  },
  {
    id: 'guardpost',
    index: '04',
    superLabel: '04 // ZERO-TRUST UTILITY',
    title: 'GuardPost (Artifact Firewall)',
    meta: 'Client-Side Security • Privacy',
    categories: ['FULL-STACK & SECURITY'],
    badge: '0KB SERVER UPLOAD',
    pitch: 'In-memory secret & PII sanitization firewall for JSON and HAR files',
    details:
      'Zero-trust, zero-server-upload browser architecture protecting developer logs before sharing.',
    stack: ['In-Memory JS', 'Entropy Scanner', 'JSON / HAR Parser', 'Zero-Trust'],
    links: [
      {
        label: 'LAUNCH LIVE APP',
        href: 'https://artifact-firewall.vercel.app',
        primary: true,
      },
    ],
    diagramType: 'guardpost',
    caseStudy: {
      metrics: ['0 KB Server Upload', 'In-Memory Browser Execution', 'JSON + HAR Support'],
      problem:
        'Developers accidentally leak API keys, JWTs, and PII when sharing .har or .json debug logs.',
      pipeline: [
        'Client File Drop',
        'In-Memory Regex + Entropy Scanner',
        'Deterministic Redaction Engine',
        'Clean Export (Zero network upload)',
      ],
      decisions:
        'Executed all regex pattern matching and Shannon entropy scans strictly inside browser memory so sensitive network artifacts never cross a backend boundary.',
    },
  },
  {
    id: 'onthespot',
    index: '05',
    superLabel: '05 // HYPERLOCAL DISPATCH',
    title: 'OnTheSpot',
    meta: 'Geospatial • Native Browser APIs',
    categories: ['SYSTEMS & GEO'],
    badge: 'OFFLINE-RESILIENT',
    pitch: 'Offline-resilient hyperlocal emergency response web app',
    details:
      'Built with Vanilla JS, Leaflet.js, OpenStreetMap Overpass API, Web Speech API voice SOS, Battery API low-power mode, diagnostic wizard, and UPI rate cards.',
    stack: ['Vanilla JS', 'Leaflet.js', 'Overpass API', 'Web Speech API', 'Battery API'],
    links: [
      { label: 'GITHUB PROFILE', href: 'https://github.com/lamesahil', primary: false },
    ],
    diagramType: 'onthespot',
    caseStudy: {
      metrics: ['Zero-Framework Bundle', 'Voice SOS', 'Battery-Aware UI'],
      problem:
        'Emergency roadside and medical lookups fail under weak mobile networks and critical battery drain.',
      pipeline: [
        'OpenStreetMap Overpass API',
        'Leaflet.js Spatial Layer',
        'Web Speech API (Voice SOS)',
        'Battery Status API (Auto Low-Power UI)',
        'UPI Rate Cards',
      ],
      decisions:
        'Built in dependency-light Vanilla JS with native browser APIs to minimize initial payload and degrade gracefully to high-contrast low-power triage mode.',
    },
  },
  {
    id: 'valid8',
    index: '06',
    superLabel: '06 // STARTUP VALIDATION',
    title: 'Valid8.ai',
    meta: 'AI Product • National Hackathon',
    categories: ['AGENTIC AI'],
    badge: 'AIH 2026 PHASE 2',
    pitch: 'AI-powered startup validation and market stress-testing platform',
    details: 'Shortlisted for Phase 2 at All India Hackathon 2026.',
    stack: ['Gemini API', 'React', 'Market Stress-Testing', 'AI Agents'],
    links: [
      { label: 'GITHUB PROFILE', href: 'https://github.com/lamesahil', primary: false },
    ],
    diagramType: 'valid8',
    caseStudy: {
      metrics: ['All India Hackathon 2026', 'Phase 2 Shortlist', 'Multi-Angle Scoring'],
      problem:
        'Early-stage founders rely on biased feedback instead of structured stress-testing against competitors and unit-economics risk.',
      pipeline: [
        'Startup Thesis Input',
        'Multi-Angle Market & Competitor Stress-Test',
        'Structured Viability Scorecard',
      ],
      decisions:
        'Decomposed validation into isolated critic passes (moat, competition, unit economics) rather than a single optimistic LLM summary.',
    },
  },
];

export const COMPACT_EXPERIMENTS = [
  {
    id: 'loomverify',
    index: '07.A',
    title: 'LoomVerify',
    category: 'FULL-STACK & SECURITY',
    meta: 'Verification Platform',
    description: 'Digital verification web platform.',
    links: [{ label: 'loom-verify.vercel.app', href: 'https://loom-verify.vercel.app' }],
  },
  {
    id: 'aethra',
    index: '07.B',
    title: 'Aethra',
    category: 'AGENTIC AI',
    meta: 'HackNext • ML Healthcare',
    description: 'Machine-learning vocal biomarker disease prediction web app (HackNext).',
    links: [{ label: 'github.com/lamesahil', href: 'https://github.com/lamesahil' }],
  },
  {
    id: 'nexus-cinemetrics',
    index: '07.C',
    title: 'Nexus & CineMetrics',
    category: 'FULL-STACK & SECURITY',
    meta: '3D Web • Cinema Analytics',
    description: 'Interactive 3D web experiences & cinema analytics.',
    links: [
      { label: 'nexus3dgames.vercel.app', href: 'https://nexus3dgames.vercel.app' },
      { label: 'cinemetrics-zeta.vercel.app', href: 'https://cinemetrics-zeta.vercel.app' },
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    code: 'SYS.01',
    title: 'Languages',
    subtitle: 'Core systems, DSA & scripting primitives',
    items: [
      { name: 'C++', tag: 'DSA / Core' },
      { name: 'C', tag: 'Low-Level' },
      { name: 'Python', tag: 'ML / Scripts' },
      { name: 'Java', tag: 'OOP / Systems' },
      { name: 'JavaScript (ES6+)', tag: 'Web Runtime' },
      { name: 'SQL', tag: 'Relational' },
    ],
  },
  {
    id: 'frontend',
    code: 'SYS.02',
    title: 'Frontend & Motion',
    subtitle: 'Editorial UI, WebGL & deterministic motion',
    items: [
      { name: 'React', tag: 'UI Engine' },
      { name: 'Next.js', tag: 'SSR / App Router' },
      { name: 'Tailwind CSS', tag: 'Design Tokens' },
      { name: 'HTML5 / CSS3', tag: 'Semantic / Grid' },
      { name: 'Three.js / React Three Fiber', tag: '3D / WebGL' },
      { name: 'Framer Motion', tag: 'Motion' },
    ],
  },
  {
    id: 'backend',
    code: 'SYS.03',
    title: 'Backend & Databases',
    subtitle: 'APIs, auth & vector-backed persistence',
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'REST APIs' },
      { name: 'PostgreSQL', tag: 'ACID DB' },
      { name: 'pgvector', tag: 'Vector Index' },
      { name: 'Supabase', tag: 'BaaS / Auth' },
      { name: 'MongoDB', tag: 'Document Store' },
      { name: 'MySQL', tag: 'Relational' },
      { name: 'SQLite', tag: 'Embedded' },
    ],
  },
  {
    id: 'ai-devops',
    code: 'SYS.04',
    title: 'AI, AST & DevOps',
    subtitle: 'Agentic orchestration, AST pruning & sandboxes',
    items: [
      { name: 'Google Gemini API', tag: 'LLM Reasoning' },
      { name: 'Babel AST', tag: 'Code Pruning' },
      { name: 'RAG / Vector Search', tag: 'Retrieval' },
      { name: 'Docker', tag: 'Sandboxing' },
      { name: 'Git / GitHub', tag: 'Version Control' },
      { name: 'Vercel', tag: 'Edge Deploy' },
      { name: 'Streamlit', tag: 'ML Prototypes' },
    ],
  },
];

export const TIMELINE_STEPS = [
  {
    id: 'step-01',
    type: 'standard',
    step: 'STEP 01',
    period: '2023 – 2024',
    title: 'FOUNDATIONS',
    description:
      'Scored 93rd percentile in MHT-CET (87% SSC, 72% HSC); entered B.E. Information Technology at TCET, Mumbai and maintain a 9.11 CGPA (3-Sem Avg).',
    highlights: ['93rd %ile MHT-CET', '87% SSC • 72% HSC', '9.11 CGPA (3-Sem Avg)'],
  },
  {
    id: 'step-02',
    type: 'standard',
    step: 'STEP 02',
    period: 'JAN – JUL 2026',
    title: 'FIRST PRODUCTS & ML',
    description:
      'Built Python/SQLite desktop apps, ML healthcare predictors (Aethra, PulseBridge), and started technical writing on sahillog.me.',
    highlights: ['Python / SQLite Apps', 'Aethra & PulseBridge', 'sahillog.me'],
  },
  {
    id: 'step-03',
    type: 'standard',
    step: 'STEP 03',
    period: 'AUG – OCT 2026',
    title: 'AGENTIC AI & LEADERSHIP',
    description:
      'Shortlisted in All India Hackathon 2026 (Valid8.ai), placed #6 (98/100) at ORCHESTRATE with GitSuture, shipped REVERSE.ENG & GuardPost, and served on the Event Operations & Creative Team for ACM TCET (Zephyr 2026) leading tournament operations and creative strategy.',
    highlights: ['#6 ORCHESTRATE (98/100)', 'AIH 2026 Phase 2', 'ACM TCET Zephyr 2026'],
  },
  {
    id: 'extra-step',
    type: 'extra',
    step: 'EXTRA STEP',
    period: 'OPEN SOURCE & WRITING',
    title: 'VERIFY MY CODE',
    description:
      'Inspect repositories, architectural postmortems, and shipped deployments directly.',
    links: [
      { label: 'github.com/lamesahil', href: 'https://github.com/lamesahil' },
      { label: 'sahillog.me', href: 'https://sahillog.me' },
    ],
  },
  {
    id: 'future-step',
    type: 'future',
    step: 'FUTURE STEP',
    period: 'AVAILABLE NOW',
    title: 'IT DEPENDS ON YOU',
    description:
      'Open to Software Engineering, Full-Stack MERN, and AI Engineering internships where shipping velocity and systems thinking matter.',
    ctaLabel: 'CONNECT FOR SWE / AI INTERNSHIP',
  },
];
