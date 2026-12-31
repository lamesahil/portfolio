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
  { value: '6 LIVE', label: 'DEPLOYED APPS (+1 AI REPO)' },
];

export const PROJECT_CATEGORIES = [
  'ALL',
  'AGENTIC AI',
  'FULL-STACK & SECURITY',
];

/**
 * TIER 1: LIVE DEPLOYED PROJECTS (Main Featured Stack)
 * Every project here has a verified live deployed URL returning HTTP 200.
 */
export const FEATURED_PROJECTS = [
  {
    id: 'the-kraving-korner',
    index: '01',
    superLabel: '01 // CLIENT PROJECT · FULL-STACK MERN',
    title: 'The Kraving Korner',
    meta: 'MERN • CLOUDINARY • VERCEL',
    categories: ['FULL-STACK & SECURITY'],
    badge: 'CLIENT PROJECT · LIVE',
    pitch:
      'Production recipe CMS built for a client on the pure MERN stack ("Recipes you\'ll krave."), featuring staged instructions, grouped text-only ingredient tables, a fraction-aware serving scaler, Google OAuth RBAC, and Cloudinary media cleanup.',
    details:
      'Built and shipped for a real client on MongoDB Atlas, Express, React, and Node.js — deployed on Vercel Serverless with a permanent 308 redirect from the legacy URL to the-kraving-korner.vercel.app.',
    highlights: [
      'Client-Tailored CMS: Optional staged instructions (stepStages, per-step checkboxes, print break rules, JSON-LD HowToSection), grouped 2-column INGREDIENT | QUANTITY hairline table, and 1x/2x/4x Unicode-fraction serving scaler',
      'Auth & Security Hardening: Dual-admin Google OAuth with host-only httpOnly / Secure / SameSite=Lax JWT cookies, ADMIN_EMAILS allowlist, Helmet COOP (same-origin-allow-popups) & CSP headers, rate limiting, and Zod validation',
      'Media, Search & UX: Cloudinary uploads with public_id orphan cleanup, 4 MB Multer + magic-byte checks, Draft/Publish isolation, pagination, MongoDB compound/text indexes, AbortController search, multi-cuisine filtering, and SVG kitchen hero with Web Audio API SFX',
      'Deployment: Pure MERN on Vercel Serverless (api/index.js, cached Mongoose, trust proxy) with permanent 308 legacy redirect and automated Vitest server tests',
    ],
    stack: [
      'MongoDB Atlas',
      'Express',
      'React',
      'Node.js',
      'Cloudinary',
      'Google OAuth',
      'Zod',
      'Vercel',
    ],
    liveUrl: 'https://the-kraving-korner.vercel.app',
    repoUrl: 'https://github.com/lamesahil/the-kraving-korner',
    diagramType: 'the-kraving-korner',
    caseStudy: {
      metrics: [
        'Client Project · Live',
        'Pure MERN Stack',
        'Vercel Serverless',
        'Vitest Server Tests',
      ],
      problem:
        'The client needed a self-managed recipe CMS supporting multi-stage cooking workflows, accurate fraction-aware scaling, secure dual-admin editing, and clean media lifecycle management without bloated third-party CMS lock-in.',
      pipeline: [
        'React SPA (SVG Kitchen Hero + Web Audio API SFX + AbortController Search)',
        'Vercel Serverless Entry (api/index.js, Trust Proxy, Rate Limiting & Helmet CSP)',
        'Dual-Admin Google OAuth (httpOnly / Secure / SameSite=Lax JWT + ADMIN_EMAILS + Zod)',
        'MongoDB Atlas (Cached Mongoose, Compound/Text Indexes & Draft/Publish Isolation)',
        'Cloudinary Pipeline (4 MB Multer, Magic-Byte Checks & public_id Orphan Cleanup)',
      ],
      decisions:
        'Cached the Mongoose connection for Vercel Serverless reuse, enforced host-only httpOnly / Secure / SameSite=Lax session cookies behind an ADMIN_EMAILS allowlist with COOP (same-origin-allow-popups) and CSP headers, and handled 1x/2x/4x Unicode-fraction scaling (ranges, mixed fractions, dual units) deterministically on the client.',
      architectureHighlights: [
        {
          title: 'Client-Tailored CMS',
          detail:
            'Built around real client workflows with optional staged instructions (stepStages with per-step checkboxes, print break rules, and JSON-LD HowToSection), optional grouped ingredients in a unified 2-column INGREDIENT | QUANTITY hairline table (zero placeholder boxes), and a 1x/2x/4x Unicode-fraction serving scaler (ranges, mixed fractions, and dual units).',
        },
        {
          title: 'Auth & Security Hardening',
          detail:
            'Dual-admin Google OAuth with host-only httpOnly / Secure / SameSite=Lax JWT session cookies, ADMIN_EMAILS allowlist guarding mutations and drafts, Helmet with COOP (same-origin-allow-popups) & CSP headers, rate limiting, and Zod payload validation.',
        },
        {
          title: 'Media, Search & UX',
          detail:
            'Cloudinary uploads with public_id orphan cleanup, 4 MB Multer + magic-byte checks, Draft/Publish isolation, server-side pagination, MongoDB compound/text indexes, debounced AbortController search, multi-cuisine filtering (including Korean), and an interactive illustrated SVG kitchen hero with zero-asset Web Audio API SFX.',
        },
        {
          title: 'Deployment',
          detail:
            'Pure MERN deployed on Vercel Serverless (api/index.js, cached Mongoose connection, trust proxy) with a permanent 308 redirect from the legacy URL to the-kraving-korner.vercel.app, backed by automated Vitest server tests.',
        },
      ],
    },
  },
  {
    id: 'incident-pulse',
    index: '02',
    superLabel: '02 // CODESTORM HACKATHON (IGDTUW)',
    title: 'Incident Pulse',
    meta: 'SERVERPOD • WEBSOCKETS • CLOUD',
    categories: ['FULL-STACK & SECURITY'],
    badge: 'SOLO BUILD • 2026',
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
    liveUrl: 'https://incident-pulse-cs.serverpod.space/',
    repoUrl: 'https://github.com/lamesahil/incident-pulse',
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
    id: 'guardpost',
    index: '03',
    superLabel: '03 // ZERO-TRUST SECURITY UTILITY',
    title: 'GuardPost (Artifact Firewall)',
    meta: 'REACT • EXPRESS • VERCEL',
    categories: ['FULL-STACK & SECURITY'],
    badge: 'SOLO BUILD • 0KB LEAK',
    pitch:
      'Secret & PII sanitization firewall protecting JSON and HAR debug artifacts before developers share logs.',
    details:
      'Inspects HTTP Archive (.har) and JSON payloads for AWS keys, JWTs, database URIs, and PII — replacing sensitive tokens with safe deterministic placeholders prior to export.',
    highlights: [
      'Detects AWS credentials, JWTs, Bearer tokens, database URIs, and raw PII inside HAR & JSON payloads',
      'Deterministic redaction engine replaces leaked tokens with safe [REDACTED_SECRET] placeholders',
      'React + TypeScript + Tailwind frontend paired with stateless Multer memory-storage Express gateway',
      'Keyboard-friendly dark developer UX engineered so security checks add zero workflow friction',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Vercel'],
    liveUrl: 'https://artifact-firewall.vercel.app',
    repoUrl: 'https://github.com/lamesahil/artifact-firewall',
    diagramType: 'guardpost',
    caseStudy: {
      metrics: ['In-Memory Processing', 'JSON + HAR Support', 'Live on Vercel'],
      problem:
        'Developers accidentally leak API keys, JWTs, and PII when sharing .har or .json debug logs.',
      pipeline: [
        'Artifact File Drop (.har / .json)',
        'Regex + Entropy Secret Scanner',
        'Deterministic Redaction Engine',
        'Clean Sanitized Export',
      ],
      decisions:
        'Used stateless in-memory inspection with deterministic placeholder substitution so debug structure stays intact while secrets and PII never persist to disk.',
    },
  },
  {
    id: 'nexus',
    index: '04',
    superLabel: '04 // IMMERSIVE 3D FULL-STACK',
    title: 'Nexus 3D',
    meta: 'THREE.JS • MERN • VERCEL',
    categories: ['FULL-STACK & SECURITY'],
    badge: 'LIVE WEBGL • 2026',
    pitch:
      '3D WebGL-powered personal game tracker combining React Three Fiber geometries with authenticated backlog analytics.',
    details:
      'Full-stack personal gaming library integrating interactive Three.js 3D scenes, RAWG live metadata & Metacritic scores, Google OAuth 2.0 identity, and private MongoDB review logs.',
    highlights: [
      'Interactive WebGL floating geometries built with Three.js and React Three Fiber',
      'User-isolated MongoDB Atlas backlog persistence authenticated via Google Identity Services',
      'Live RAWG API fetch for game metadata, release timelines, and Metacritic scores',
      'Encrypted private review logs, 5-star ratings, and responsive Tailwind + Framer Motion UI',
    ],
    stack: ['React', 'Three.js', 'React Three Fiber', 'Node.js', 'MongoDB', 'Google OAuth'],
    liveUrl: 'https://nexus3dgames.vercel.app',
    repoUrl: 'https://github.com/lamesahil/Nexus',
    diagramType: 'nexus',
    caseStudy: {
      metrics: ['Three.js WebGL', 'RAWG Live API', 'Google OAuth 2.0'],
      problem:
        'Static CRUD game trackers feel flat and lack rich live metadata or interactive spatial feedback.',
      pipeline: [
        'Google Identity Auth',
        'React Three Fiber WebGL Scene',
        'RAWG Metadata Hydration',
        'Express REST API + MongoDB Atlas',
      ],
      decisions:
        'Decoupled WebGL canvas rendering from REST state updates so 3D camera interaction remains fluid during RAWG API and MongoDB fetches.',
    },
  },
  {
    id: 'cinemetrics',
    index: '05',
    superLabel: '05 // DATA-DRIVEN FILM ANALYTICS',
    title: 'CineMetrics',
    meta: 'MERN • TMDB API • VERCEL',
    categories: ['FULL-STACK & SECURITY'],
    badge: 'LIVE ANALYTICS • 2026',
    pitch:
      'Full-stack personal film logging and real-time viewing analytics dashboard powered by TMDB metadata.',
    details:
      'Authenticated cinema tracker with JWT + bcryptjs auth, automated TMDB release-year and genre hydration, and real-time watch-state metrics across total films, ratings, and top genres.',
    highlights: [
      'Automated TMDB API metadata hydration for release dates, posters, and exact genre taxonomies',
      'Secure JWT & bcryptjs authentication with isolated per-user watchlists',
      'Dynamic status toggling between Watched and Pending queues with instant metric recalculation',
      'Live personal analytics computing total films logged, average rating, and top genre breakdown',
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'TMDB API'],
    liveUrl: 'https://cinemetrics-zeta.vercel.app',
    repoUrl: 'https://github.com/lamesahil/cinemetrics',
    diagramType: 'cinemetrics',
    caseStudy: {
      metrics: ['TMDB API Sync', 'JWT + bcryptjs', 'Live Vercel + Render'],
      problem:
        'Manual film spreadsheets require tedious metadata entry and offer zero dynamic genre or rating analytics.',
      pipeline: [
        'JWT Auth Gateway',
        'TMDB Search & Metadata Hydrator',
        'MongoDB Watchlist Store',
        'Real-Time Analytics Aggregator',
      ],
      decisions:
        'Normalized TMDB genre IDs at write time in Express so analytics aggregations compute directly from stored MongoDB records without extra third-party round trips.',
    },
  },
];

/**
 * TIER 2: REPO-ONLY & SYSTEMS ARCHIVES (Bottom Grid)
 * High-craft projects running locally, in Docker/CLI, or archived in hackathons without a public hosted URL.
 */
export const REPO_ONLY_PROJECTS = [
  {
    id: 'gitsuture',
    index: '01',
    superLabel: 'REPO 01 // ORCHESTRATE #6 (98/100)',
    title: 'GitSuture',
    category: 'AGENTIC AI',
    categories: ['AGENTIC AI'],
    meta: 'Agentic AI • Babel AST • Docker',
    badge: '#6 OVERALL • 98/100',
    pitch: 'Autonomous GitHub PR reviewer & self-healing bug fixer',
    description:
      'Ranked #6 Overall (Top 10) with 98/100 and 30/30 AI Depth at ORCHESTRATE (7,798 LOC). Uses Babel AST pruning, Gemini 2.5 Flash, and isolated Docker sandboxes to catch, patch, and verify bugs.',
    stack: ['Babel AST', 'Gemini API', 'Docker', 'Node.js', 'SQLite'],
    repoUrl: 'https://github.com/lamesahil/gitsuture-ai',
    diagramType: 'gitsuture',
    caseStudy: {
      metrics: ['98/100 Score', '#6 Overall (Top 10)', '30/30 AI Depth', '7,798 LOC'],
      problem:
        'LLM code reviewers hallucinate fixes or choke on massive PR diffs when fed unstructured repository context.',
      pipeline: [
        'GitHub PR Webhook Trigger',
        'Stage 1: Isolated Docker Test Executor (1 GiB RAM, network off)',
        'Stage 2: Babel AST Context Pruning + Gemini 2.5 Flash Repair',
        'Stage 3: Unified Diff Patch & Sandbox Re-Verification (Max 3 Retries)',
        'Auto-PR Commit & Diagnostic Comment',
      ],
      decisions:
        'Deterministic AST slicing reduced token bloat while isolated Docker containers guaranteed zero untrusted code execution on host, with automatic rollback on failed verification.',
    },
  },
  {
    id: 'reverse-eng',
    index: '02',
    superLabel: 'REPO 02 // AGENTIC CODEBASE RAG',
    title: 'REVERSE.ENG',
    category: 'AGENTIC AI',
    categories: ['AGENTIC AI', 'FULL-STACK & SECURITY'],
    meta: 'RAG • pgvector • Full-Stack',
    badge: 'VECTOR RAG ENGINE',
    pitch: 'Agentic AI codebase exploration and architectural chat engine',
    description:
      'Built with React, Node.js, Express, Supabase (pgvector), Clerk Auth, and Gemini API to index multi-file repositories and answer deep structural queries.',
    stack: ['React', 'Node.js', 'Express', 'Supabase pgvector', 'Clerk', 'Gemini API'],
    liveUrl: 'https://reverse-eng.vercel.app/',
    repoUrl: 'https://github.com/lamesahil/reverse-eng',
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
    title: 'FIRST PRODUCTS & FULL-STACK',
    description:
      'Built Python/SQLite desktop apps, full-stack MERN analytics platforms (Nexus 3D, CineMetrics), and started technical writing on sahillog.me.',
    highlights: ['Python / SQLite Apps', 'Nexus 3D & CineMetrics', 'sahillog.me'],
  },
  {
    id: 'step-03',
    type: 'standard',
    step: 'STEP 03',
    period: 'AUG – OCT 2026',
    title: 'AGENTIC AI & LEADERSHIP',
    description:
      'Placed #6 (98/100) at ORCHESTRATE with GitSuture, shipped Incident Pulse, REVERSE.ENG & GuardPost, and served on the Event Operations & Creative Team for ACM TCET (Zephyr 2026) leading tournament operations and creative strategy.',
    highlights: ['#6 ORCHESTRATE (98/100)', 'CodeStorm (IGDTUW)', 'ACM TCET Zephyr 2026'],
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
