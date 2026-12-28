/**
 * Custom inline SVG system architecture diagrams (viewBox="0 0 400 160").
 * Uses 1px crisp strokes in #27272E / #D4FF00, monospace labels,
 * and subtle animated stroke-dashoffset data-flow pulses (.svg-flow-dash).
 */
export default function ProjectDiagram({ type }) {
  const gridPattern = (id) => (
    <defs>
      <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
        <path
          d="M 20 0 L 0 0 0 20"
          fill="none"
          stroke="rgba(255,255,255,0.035)"
          strokeWidth="1"
        />
      </pattern>
    </defs>
  );

  if (type === 'gitsuture') {
    return (
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label="GitSuture pipeline: PR DIFF to BABEL AST to GEMINI AI to DOCKER SANDBOX to VERIFIED PATCH"
      >
        {gridPattern('grid-gs')}
        <rect width="400" height="160" fill="#0B0B0D" />
        <rect width="400" height="160" fill="url(#grid-gs)" />

        {/* Node 1: PR DIFF */}
        <rect x="14" y="24" width="76" height="44" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="52" y="43" fill="#8E8E98" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          INPUT
        </text>
        <text x="52" y="57" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          PR DIFF
        </text>

        <line x1="90" y1="46" x2="112" y2="46" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="110,43 116,46 110,49" fill="#D4FF00" />

        {/* Node 2: [BABEL AST] */}
        <rect x="116" y="24" width="84" height="44" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="158" y="43" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          SLICER
        </text>
        <text x="158" y="57" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [BABEL AST]
        </text>

        <line x1="200" y1="46" x2="222" y2="46" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="220,43 226,46 220,49" fill="#D4FF00" />

        {/* Node 3: [GEMINI AI] */}
        <rect x="226" y="24" width="84" height="44" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="268" y="43" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          30/30 DEPTH
        </text>
        <text x="268" y="57" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [GEMINI AI]
        </text>

        {/* Elbow to Bottom Row */}
        <path
          d="M 310 46 L 348 46 L 348 92"
          fill="none"
          stroke="#D4FF00"
          strokeWidth="1"
          className="svg-flow-dash"
        />
        <polygon points="345,90 348,96 351,90" fill="#D4FF00" />

        {/* Node 4: [DOCKER SANDBOX] */}
        <rect x="218" y="96" width="168" height="44" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <circle cx="231" cy="110" r="2.5" fill="#FF5E1A" />
        <text x="240" y="113" fill="#8E8E98" fontSize="7" fontFamily="JetBrains Mono, monospace">
          ISOLATED EXECUTION
        </text>
        <text x="302" y="129" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [DOCKER SANDBOX]
        </text>

        {/* Flow left to Verified Patch */}
        <line x1="218" y1="118" x2="180" y2="118" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="182,115 176,118 182,121" fill="#D4FF00" />

        {/* Node 5: VERIFIED PATCH */}
        <rect x="14" y="96" width="162" height="44" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="95" y="113" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          98/100 PASS • 7,798 LOC
        </text>
        <text x="95" y="129" fill="#D4FF00" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          VERIFIED PATCH
        </text>
      </svg>
    );
  }

  if (type === 'incident-pulse') {
    return (
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label="Incident Pulse pipeline: FLUTTER WEB CLIENT to PULSE STREAM WS to SERVERPOD 4.2.0 plus RELIC to POSTGRESQL CLOUD to POST-MORTEM .MD"
      >
        {gridPattern('grid-ip')}
        <rect width="400" height="160" fill="#0B0B0D" />
        <rect width="400" height="160" fill="url(#grid-ip)" />

        {/* Node 1: FLUTTER WEB CLIENT */}
        <rect x="14" y="20" width="104" height="48" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="66" y="37" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          DART 3.14.4
        </text>
        <text x="66" y="51" fill="#F4F4F0" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          FLUTTER WEB
        </text>
        <text x="66" y="61" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          CLIENT
        </text>

        <line x1="118" y1="44" x2="138" y2="44" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="136,41 142,44 136,47" fill="#D4FF00" />

        {/* Node 2: [PULSE STREAM (WS)] */}
        <rect x="142" y="20" width="114" height="48" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <circle cx="152" cy="31" r="2.5" fill="#FF5E1A" />
        <text x="160" y="34" fill="#FF5E1A" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          LIVE WS STREAM
        </text>
        <text x="199" y="51" fill="#D4FF00" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [PULSE STREAM]
        </text>
        <text x="199" y="61" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          (WS)
        </text>

        <line x1="256" y1="44" x2="276" y2="44" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="274,41 280,44 274,47" fill="#D4FF00" />

        {/* Node 3: [SERVERPOD 4.2.0 + RELIC] */}
        <rect x="280" y="20" width="106" height="48" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="333" y="37" fill="#D4FF00" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          RATE-LIMIT + RPC
        </text>
        <text x="333" y="51" fill="#F4F4F0" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [SERVERPOD 4.2.0
        </text>
        <text x="333" y="61" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          + RELIC]
        </text>

        {/* Elbow to Bottom Row */}
        <path
          d="M 333 68 L 333 92"
          fill="none"
          stroke="#D4FF00"
          strokeWidth="1"
          className="svg-flow-dash"
        />
        <polygon points="330,90 333,96 336,90" fill="#D4FF00" />

        {/* Node 4: [POSTGRESQL CLOUD] */}
        <rect x="216" y="96" width="170" height="46" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="301" y="113" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          STATUSUPDATE TIMELINES
        </text>
        <text x="301" y="129" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [POSTGRESQL CLOUD]
        </text>

        {/* Flow left to Post-Mortem */}
        <line x1="216" y1="119" x2="180" y2="119" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="182,116 176,119 182,122" fill="#D4FF00" />

        {/* Node 5: POST-MORTEM .MD */}
        <rect x="14" y="96" width="162" height="46" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="95" y="113" fill="#D4FF00" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          ONE-CLICK MTTR COMPILER
        </text>
        <text x="95" y="129" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          POST-MORTEM .MD
        </text>
      </svg>
    );
  }

  if (type === 'reverse') {
    return (
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label="REVERSE.ENG pipeline: CODEBASE to EMBEDDINGS to PGVECTOR DB to RAG AGENT"
      >
        {gridPattern('grid-rev')}
        <rect width="400" height="160" fill="#0B0B0D" />
        <rect width="400" height="160" fill="url(#grid-rev)" />

        {/* Node 1: CODEBASE */}
        <rect x="14" y="50" width="76" height="60" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="52" y="72" fill="#8E8E98" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          INGEST
        </text>
        <text x="52" y="88" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          CODEBASE
        </text>

        <line x1="90" y1="80" x2="112" y2="80" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="110,77 116,80 110,83" fill="#D4FF00" />

        {/* Node 2: [EMBEDDINGS] */}
        <rect x="116" y="50" width="84" height="60" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="158" y="72" fill="#8E8E98" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          CHUNKER
        </text>
        <text x="158" y="88" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [EMBEDDINGS]
        </text>

        <line x1="200" y1="80" x2="222" y2="80" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="220,77 226,80 220,83" fill="#D4FF00" />

        {/* Node 3: [PGVECTOR DB] */}
        <rect x="226" y="50" width="84" height="60" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="268" y="72" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          SUPABASE
        </text>
        <text x="268" y="88" fill="#D4FF00" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [PGVECTOR DB]
        </text>

        <line x1="310" y1="80" x2="328" y2="80" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="326,77 332,80 326,83" fill="#D4FF00" />

        {/* Node 4: [RAG AGENT] */}
        <rect x="332" y="50" width="54" height="60" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <circle cx="342" cy="61" r="2.5" fill="#FF5E1A" />
        <text x="359" y="77" fill="#F4F4F0" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [RAG]
        </text>
        <text x="359" y="90" fill="#D4FF00" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          AGENT
        </text>

        {/* Bottom Metadata Rail */}
        <line x1="14" y1="134" x2="386" y2="134" stroke="#27272E" strokeWidth="1" />
        <text x="14" y="148" fill="#8E8E98" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          CLERK AUTH • EXPRESS / NODE ORCHESTRATOR • GEMINI CHAT
        </text>
      </svg>
    );
  }

  if (type === 'guardpost') {
    return (
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label="GuardPost pipeline: RAW .HAR/.JSON to IN-MEMORY FIREWALL to REDACTED SAFE FILE"
      >
        {gridPattern('grid-gp')}
        <rect width="400" height="160" fill="#0B0B0D" />
        <rect width="400" height="160" fill="url(#grid-gp)" />

        {/* Node 1: RAW .HAR/.JSON */}
        <rect x="14" y="34" width="106" height="82" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <circle cx="26" cy="48" r="2.5" fill="#FF5E1A" />
        <text x="34" y="51" fill="#FF5E1A" fontSize="7" fontFamily="JetBrains Mono, monospace">
          SECRETS + PII
        </text>
        <text x="67" y="78" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          RAW
        </text>
        <text x="67" y="92" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          .HAR / .JSON
        </text>

        <line x1="120" y1="75" x2="144" y2="75" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="142,72 148,75 142,78" fill="#D4FF00" />

        {/* Node 2: [IN-MEMORY FIREWALL] */}
        <rect x="148" y="24" width="104" height="102" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="200" y="45" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          0 KB UPLOAD
        </text>
        <line x1="158" y1="53" x2="242" y2="53" stroke="#27272E" strokeWidth="1" />
        <text x="200" y="73" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [IN-MEMORY
        </text>
        <text x="200" y="87" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          FIREWALL]
        </text>
        <text x="200" y="111" fill="#8E8E98" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          REGEX + ENTROPY
        </text>

        <line x1="252" y1="75" x2="276" y2="75" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="274,72 280,75 274,78" fill="#D4FF00" />

        {/* Node 3: REDACTED SAFE FILE */}
        <rect x="280" y="34" width="106" height="82" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="333" y="51" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          ZERO-TRUST ✓
        </text>
        <text x="333" y="78" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          REDACTED
        </text>
        <text x="333" y="92" fill="#D4FF00" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          SAFE FILE
        </text>

        <line x1="14" y1="140" x2="386" y2="140" stroke="#27272E" strokeWidth="1" />
        <text x="14" y="152" fill="#8E8E98" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          CLIENT-SIDE SANITIZER • ZERO NETWORK EGRESS
        </text>
      </svg>
    );
  }

  if (type === 'onthespot') {
    return (
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label="OnTheSpot pipeline: GPS plus VOICE SOS to OVERPASS API to OFFLINE DISPATCH"
      >
        {gridPattern('grid-ots')}
        <rect width="400" height="160" fill="#0B0B0D" />
        <rect width="400" height="160" fill="url(#grid-ots)" />

        {/* Node 1: GPS + VOICE SOS */}
        <rect x="14" y="38" width="104" height="72" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <circle cx="26" cy="52" r="2.5" fill="#FF5E1A" />
        <text x="34" y="55" fill="#FF5E1A" fontSize="7" fontFamily="JetBrains Mono, monospace">
          WEB SPEECH
        </text>
        <text x="66" y="78" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          GPS +
        </text>
        <text x="66" y="92" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          VOICE SOS
        </text>

        <line x1="118" y1="74" x2="144" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="142,71 148,74 142,77" fill="#D4FF00" />

        {/* Node 2: [OVERPASS API] */}
        <rect x="148" y="38" width="104" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="200" y="55" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          OSM + LEAFLET
        </text>
        <text x="200" y="83" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [OVERPASS API]
        </text>

        <line x1="252" y1="74" x2="278" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="276,71 282,74 276,77" fill="#D4FF00" />

        {/* Node 3: OFFLINE DISPATCH */}
        <rect x="282" y="38" width="104" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="334" y="55" fill="#8E8E98" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          LOW-POWER UI
        </text>
        <text x="334" y="78" fill="#D4FF00" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          OFFLINE
        </text>
        <text x="334" y="92" fill="#D4FF00" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          DISPATCH
        </text>

        <line x1="14" y1="134" x2="386" y2="134" stroke="#27272E" strokeWidth="1" />
        <text x="14" y="148" fill="#8E8E98" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          BATTERY API • DIAGNOSTIC WIZARD • UPI RATE CARDS
        </text>
      </svg>
    );
  }

  if (type === 'valid8') {
    return (
      <svg
      viewBox="0 0 400 160"
      className="h-full w-full"
      role="img"
      aria-label="Valid8.ai pipeline: IDEA THESIS to MARKET STRESS-TEST to VALIDATION SCORE"
    >
      {gridPattern('grid-v8')}
      <rect width="400" height="160" fill="#0B0B0D" />
      <rect width="400" height="160" fill="url(#grid-v8)" />

      {/* Node 1: IDEA THESIS */}
      <rect x="14" y="38" width="96" height="72" fill="#141418" stroke="#27272E" strokeWidth="1" />
      <text x="62" y="55" fill="#8E8E98" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
        INPUT
      </text>
      <text x="62" y="78" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        IDEA
      </text>
      <text x="62" y="92" fill="#F4F4F0" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        THESIS
      </text>

      <line x1="110" y1="74" x2="132" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
      <polygon points="130,71 136,74 130,77" fill="#D4FF00" />

      {/* Node 2: [MARKET STRESS-TEST] */}
      <rect x="136" y="38" width="128" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
      <text x="200" y="55" fill="#D4FF00" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
        CRITIC ENGINE
      </text>
      <text x="200" y="78" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        [MARKET
      </text>
      <text x="200" y="92" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        STRESS-TEST]
      </text>

      <line x1="264" y1="74" x2="286" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
      <polygon points="284,71 290,74 284,77" fill="#D4FF00" />

      {/* Node 3: VALIDATION SCORE */}
      <rect x="290" y="38" width="96" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
      <circle cx="301" cy="52" r="2.5" fill="#FF5E1A" />
      <text x="309" y="55" fill="#FF5E1A" fontSize="7" fontFamily="JetBrains Mono, monospace">
        AIH PHASE 2
      </text>
      <text x="338" y="78" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        VALIDATION
      </text>
      <text x="338" y="92" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        SCORE
      </text>

      <line x1="14" y1="134" x2="386" y2="134" stroke="#27272E" strokeWidth="1" />
      <text x="14" y="148" fill="#8E8E98" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
        ALL INDIA HACKATHON 2026 • PHASE 2 SHORTLIST
      </text>
    </svg>
  );
  }

  if (type === 'nexus') {
    return (
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label="Nexus 3D pipeline: GOOGLE OAUTH to REACT THREE FIBER to RAWG API to MONGODB ATLAS"
      >
        {gridPattern('grid-nx')}
        <rect width="400" height="160" fill="#0B0B0D" />
        <rect width="400" height="160" fill="url(#grid-nx)" />

        <rect x="14" y="38" width="84" height="72" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="56" y="55" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          IDENTITY
        </text>
        <text x="56" y="78" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          GOOGLE
        </text>
        <text x="56" y="92" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          OAUTH
        </text>

        <line x1="98" y1="74" x2="118" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="116,71 122,74 116,77" fill="#D4FF00" />

        <rect x="122" y="38" width="112" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <circle cx="133" cy="51" r="2.5" fill="#FF5E1A" />
        <text x="142" y="54" fill="#FF5E1A" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          WEBGL CORE
        </text>
        <text x="178" y="78" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [THREE.JS
        </text>
        <text x="178" y="92" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          R3F SCENE]
        </text>

        <line x1="234" y1="74" x2="254" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="252,71 258,74 252,77" fill="#D4FF00" />

        <rect x="258" y="38" width="128" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="322" y="55" fill="#D4FF00" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          RAWG + PERSISTENCE
        </text>
        <text x="322" y="78" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          EXPRESS API +
        </text>
        <text x="322" y="92" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          MONGODB ATLAS
        </text>

        <line x1="14" y1="134" x2="386" y2="134" stroke="#27272E" strokeWidth="1" />
        <text x="14" y="148" fill="#8E8E98" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          3D WEBGL TRACKER • METACRITIC HYDRATION • ENCRYPTED LOGS
        </text>
      </svg>
    );
  }

  if (type === 'cinemetrics') {
    return (
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label="CineMetrics pipeline: JWT AUTH to TMDB HYDRATOR to MONGODB to ANALYTICS"
      >
        {gridPattern('grid-cm')}
        <rect width="400" height="160" fill="#0B0B0D" />
        <rect width="400" height="160" fill="url(#grid-cm)" />

        <rect x="14" y="38" width="76" height="72" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="52" y="55" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          SESSION
        </text>
        <text x="52" y="83" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          JWT AUTH
        </text>

        <line x1="90" y1="74" x2="112" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="110,71 116,74 110,77" fill="#D4FF00" />

        <rect x="116" y="38" width="88" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="160" y="55" fill="#D4FF00" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          METADATA
        </text>
        <text x="160" y="83" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [TMDB API]
        </text>

        <line x1="204" y1="74" x2="226" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="224,71 230,74 224,77" fill="#D4FF00" />

        <rect x="230" y="38" width="74" height="72" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="267" y="55" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          STORE
        </text>
        <text x="267" y="83" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          MONGODB
        </text>

        <line x1="304" y1="74" x2="322" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="320,71 326,74 320,77" fill="#D4FF00" />

        <rect x="326" y="38" width="60" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="356" y="74" fill="#D4FF00" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          GENRE
        </text>
        <text x="356" y="87" fill="#D4FF00" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          METRICS
        </text>

        <line x1="14" y1="134" x2="386" y2="134" stroke="#27272E" strokeWidth="1" />
        <text x="14" y="148" fill="#8E8E98" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          WATCHED / PENDING QUEUES • GENRE + RATING AGGREGATION
        </text>
      </svg>
    );
  }

  if (type === 'pulsebridge') {
    return (
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label="PulseBridge pipeline: 10 BIOPSY FEATURES to STANDARDSCALER to LOGISTIC REGRESSION to RISK SCORE"
      >
        {gridPattern('grid-pb')}
        <rect width="400" height="160" fill="#0B0B0D" />
        <rect width="400" height="160" fill="url(#grid-pb)" />

        <rect x="14" y="38" width="102" height="72" fill="#141418" stroke="#27272E" strokeWidth="1" />
        <text x="65" y="55" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          CLINICAL INPUT
        </text>
        <text x="65" y="78" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          10 BIOPSY
        </text>
        <text x="65" y="92" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          FEATURES
        </text>

        <line x1="116" y1="74" x2="140" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="138,71 144,74 138,77" fill="#D4FF00" />

        <rect x="144" y="38" width="112" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <text x="200" y="55" fill="#D4FF00" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          SCIKIT-LEARN
        </text>
        <text x="200" y="78" fill="#F4F4F0" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          [STANDARDSCALER
        </text>
        <text x="200" y="92" fill="#D4FF00" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          + LOGREG]
        </text>

        <line x1="256" y1="74" x2="280" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
        <polygon points="278,71 284,74 278,77" fill="#D4FF00" />

        <rect x="284" y="38" width="102" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
        <circle cx="295" cy="51" r="2.5" fill="#FF5E1A" />
        <text x="304" y="54" fill="#FF5E1A" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          STREAMLIT
        </text>
        <text x="335" y="78" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          BENIGN /
        </text>
        <text x="335" y="92" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          MALIGNANT
        </text>

        <line x1="14" y1="134" x2="386" y2="134" stroke="#27272E" strokeWidth="1" />
        <text x="14" y="148" fill="#8E8E98" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          MEAN IMPUTATION • PLOTLY + SEABORN DIAGNOSTICS
        </text>
      </svg>
    );
  }

  // loomverify
  return (
    <svg
      viewBox="0 0 400 160"
      className="h-full w-full"
      role="img"
      aria-label="LoomVerify pipeline: ARTIFACT INPUT to VERIFICATION ENGINE to AUDIT TRAIL"
    >
      {gridPattern('grid-lv')}
      <rect width="400" height="160" fill="#0B0B0D" />
      <rect width="400" height="160" fill="url(#grid-lv)" />

      <rect x="14" y="38" width="104" height="72" fill="#141418" stroke="#27272E" strokeWidth="1" />
      <text x="66" y="55" fill="#8E8E98" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
        CLAIM
      </text>
      <text x="66" y="83" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        ARTIFACT
      </text>

      <line x1="118" y1="74" x2="144" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
      <polygon points="142,71 148,74 142,77" fill="#D4FF00" />

      <rect x="148" y="38" width="104" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
      <text x="200" y="55" fill="#D4FF00" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
        TRUST CHECKS
      </text>
      <text x="200" y="83" fill="#F4F4F0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        [LOOMVERIFY]
      </text>

      <line x1="252" y1="74" x2="278" y2="74" stroke="#D4FF00" strokeWidth="1" className="svg-flow-dash" />
      <polygon points="276,71 282,74 276,77" fill="#D4FF00" />

      <rect x="282" y="38" width="104" height="72" fill="#141418" stroke="#D4FF00" strokeWidth="1" />
      <text x="334" y="55" fill="#D4FF00" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
        VERIFIED ✓
      </text>
      <text x="334" y="83" fill="#D4FF00" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        AUDIT TRAIL
      </text>

      <line x1="14" y1="134" x2="386" y2="134" stroke="#27272E" strokeWidth="1" />
      <text x="14" y="148" fill="#8E8E98" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
        DIGITAL VERIFICATION • EDGE DEPLOYED ON VERCEL
      </text>
    </svg>
  );
}
