import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT_CUBIC, PROFILE, STATS } from '../data/portfolioData';
import KineticMarqueeButton from './KineticMarqueeButton';

const HEADLINE_LINES = [
  'WHO KNEW',
  'C++ & MERN',
  'WOULD LEAD TO',
  'SELF-HEALING AI?',
];

const TELEMETRY_ROWS = [
  'CURRENT FOCUS // AGENTIC WORKFLOWS & C++ DSA',
  'ROLE // EVENT OPS & CREATIVE LEAD @ ACM TCET',
  'BASE // THANE — KANDIVALI, MUMBAI [19.21°N]',
];

const OPERATING_PRINCIPLES = [
  {
    title: '01 // EXECUTION OVER TUTORIALS',
    body: 'Built and deployed 6 live full-stack & AI apps (+1 Docker/AST self-healing repo) from scratch rather than passive coursework.',
  },
  {
    title: '02 // DETERMINISTIC + AI SYSTEMS',
    body: 'Combining AST parsing, vector search (pgvector), and Docker sandboxes with LLMs.',
  },
  {
    title: '03 // CAMPUS TECH LEADERSHIP',
    body: 'Event Operations & Creative Team for ACM TCET (Zephyr 2026) & IT Dept E-Zine author.',
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="story"
      className="relative border-b border-[#27272E] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex items-center justify-between border-b border-[#27272E] pb-4 font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
          <span className="text-[#F4F4F0]">01 // PLOT TWIST &amp; ABOUT ME</span>
          <span>TCET MUMBAI • B.E. IT</span>
        </div>

        {/* Asymmetric 2-Column Editorial Split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Giant Headline + Live Engineering Telemetry / Blueprint Card */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, ease: EASE_OUT_CUBIC }}
              className="display-heading text-[clamp(2.2rem,5.2vw,4.5rem)] text-[#F4F4F0]"
            >
              {HEADLINE_LINES.map((line, i) => (
                <span
                  key={line}
                  className={`block py-0.5 ${i === 3 ? 'text-[#D4FF00]' : 'text-[#F4F4F0]'}`}
                >
                  {line}
                </span>
              ))}
            </motion.h2>

            {/* Live Engineering Telemetry / Blueprint Card */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_CUBIC }}
              className="group border border-[#27272E] bg-[#141418] p-5 transition-colors duration-150 hover:border-[#D4FF00]"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#27272E] pb-3 font-mono text-xs uppercase tracking-[0.04em] text-[#8E8E98]">
                <span className="flex items-center gap-2 text-[#F4F4F0]">
                  <span className="inline-block h-2 w-2 bg-[#FF5E1A]" />
                  <span>LIVE ENGINEERING TELEMETRY</span>
                </span>
                <span className="tabular-nums">NODE_GRAPH // v3.0</span>
              </div>

              {/* Crisp Geometric SVG Node-Graph Diagram (C++ DSA -> MERN STACK -> AGENTIC AI) */}
              <div className="border border-[#27272E] bg-[#0B0B0D] p-2">
                <svg
                  viewBox="0 0 460 112"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Evolution pipeline from C++ DSA to MERN Stack to Agentic AI"
                >
                  <defs>
                    <pattern
                      id="about-telemetry-grid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="rgba(255,255,255,0.04)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="460" height="112" fill="#0B0B0D" />
                  <rect width="460" height="112" fill="url(#about-telemetry-grid)" />

                  {/* Connection Rails */}
                  <line
                    x1="132"
                    y1="56"
                    x2="174"
                    y2="56"
                    stroke="#8E8E98"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <polygon points="172,52 180,56 172,60" fill="#8E8E98" />

                  <line
                    x1="286"
                    y1="56"
                    x2="328"
                    y2="56"
                    stroke="#D4FF00"
                    strokeWidth="1.5"
                  />
                  <polygon points="326,52 334,56 326,60" fill="#D4FF00" />

                  {/* Node 01: C++ DSA */}
                  <rect
                    x="14"
                    y="24"
                    width="118"
                    height="64"
                    fill="#141418"
                    stroke="#27272E"
                    strokeWidth="1.5"
                  />
                  <circle cx="26" cy="38" r="3" fill="#8E8E98" />
                  <text
                    x="36"
                    y="41"
                    fill="#8E8E98"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    01 // CORE
                  </text>
                  <text
                    x="24"
                    y="66"
                    fill="#F4F4F0"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    C++ DSA
                  </text>

                  {/* Node 02: MERN STACK */}
                  <rect
                    x="180"
                    y="24"
                    width="106"
                    height="64"
                    fill="#141418"
                    stroke="#27272E"
                    strokeWidth="1.5"
                  />
                  <circle cx="192" cy="38" r="3" fill="#FF5E1A" />
                  <text
                    x="202"
                    y="41"
                    fill="#8E8E98"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    02 // BUILD
                  </text>
                  <text
                    x="190"
                    y="66"
                    fill="#F4F4F0"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    MERN STACK
                  </text>

                  {/* Node 03: AGENTIC AI */}
                  <rect
                    x="334"
                    y="24"
                    width="112"
                    height="64"
                    fill="#141418"
                    stroke="#D4FF00"
                    strokeWidth="1.5"
                  />
                  <circle cx="346" cy="38" r="3" fill="#D4FF00" />
                  <text
                    x="356"
                    y="41"
                    fill="#D4FF00"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    03 // SCALE
                  </text>
                  <text
                    x="344"
                    y="66"
                    fill="#D4FF00"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    AGENTIC AI
                  </text>
                </svg>
              </div>

              {/* 3 Monospace Status Rows */}
              <div className="mt-4 divide-y divide-[#27272E] border border-[#27272E] bg-[#0B0B0D]">
                {TELEMETRY_ROWS.map((row) => (
                  <div
                    key={row}
                    className="px-3 py-2.5 font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[#8E8E98] transition-colors duration-150 group-hover:text-[#F4F4F0]"
                  >
                    {row}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Tightly Stacked Bio, Stats, Core Operating Principles & CTA */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: EASE_OUT_CUBIC }}
            className="flex flex-col gap-6 lg:col-span-6"
          >
            {/* Top: Bio Paragraph */}
            <div className="border-l-2 border-[#27272E] pl-5 text-base leading-relaxed text-[#8E8E98] sm:text-lg">
              <p>
                Second-year Bachelor of Engineering (Information Technology)
                student at{' '}
                <span className="font-medium text-[#F4F4F0]">
                  Thakur College of Engineering and Technology (TCET), Mumbai
                </span>{' '}
                (9.11 CGPA average across all 3 semesters; 93rd percentile in
                MHT-CET). Execution-first builder focused on architecting
                full-stack MERN platforms, vector-backed agentic developer
                tools, and native browser utility apps alongside rigorous C++
                Data Structures &amp; Algorithms problem-solving.
              </p>
            </div>

            {/* Middle: 3-Box Brutalist Proof Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[#27272E] bg-[#141418] p-5 transition-colors duration-150 hover:border-[#D4FF00]"
                >
                  <div className="font-mono text-2xl font-medium tabular-nums tracking-tight text-[#D4FF00]">
                    {stat.value}
                  </div>
                  <div className="mt-2 font-mono text-xs uppercase leading-snug tracking-[0.04em] text-[#8E8E98]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Below Stat Grid: Core Operating Principles / What I Bring */}
            <div className="flex flex-1 flex-col justify-between border border-[#27272E] bg-[#141418]/60 p-5 transition-colors duration-150 hover:border-[#D4FF00]">
              <div className="mb-4 flex items-center justify-between border-b border-[#27272E] pb-3 font-mono text-xs uppercase tracking-[0.04em] text-[#8E8E98]">
                <span className="text-[#F4F4F0]">
                  CORE OPERATING PRINCIPLES // WHAT I BRING
                </span>
                <span className="tabular-nums text-[#D4FF00]">03 SPECS</span>
              </div>

              <div className="divide-y divide-[#27272E] border border-[#27272E] bg-[#0B0B0D]">
                {OPERATING_PRINCIPLES.map((item) => (
                  <div key={item.title} className="p-3.5">
                    <div className="font-mono text-xs font-medium uppercase tracking-[0.04em] text-[#D4FF00]">
                      {item.title}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#8E8E98]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom: Blog Marquee CTA */}
            <div>
              <KineticMarqueeButton
                href={PROFILE.blog}
                external
                variant="secondary"
                marqueeText="READ MY TECHNICAL BLOG (SAHILLOG.ME)"
                className="w-full sm:w-auto"
              >
                READ MY TECHNICAL BLOG (SAHILLOG.ME)
              </KineticMarqueeButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
