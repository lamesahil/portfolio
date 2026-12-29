# SAHIL TIWARI (lamesahil) — Developer Portfolio

**Live Production:** https://lamesahil.vercel.app/

Personal engineering portfolio built with a **Dark Architectural Blueprint / Terminal-Brutalist** design system (`#0B0B0D` Obsidian, `#141418` elevated surfaces, `#27272E` hairlines, `#D4FF00` Acid Lime, `#FF5E1A` Signal Orange) and refined using the 9-pass [`unslop`](https://github.com/heydamir/unslop) UI methodology.

---

## Key Features

- **Terminal Boot Preloader & Live IST Status Bar:** Monospace `000` → `100%` boot curtain with `[ ENTER SYSTEM ]` trigger, paired with a sticky top bar running a live Mumbai (`Asia/Kolkata`) IST clock, time-aware status pill, and one-click email copy (`iamsahilt20@gmail.com`).
- **Architectural Dossier Hero:** Asymmetric two-column editorial split featuring framed portrait photography (`/chinu.jpeg`) with corner crosshair ticks, kinetic marquee CTAs, recruiter quick-action controls, and direct PDF resume download (`/Sahil_Tiwari_Resume.pdf`).
- **Interactive System Architecture Drawers & SVG Diagrams:** Filterable two-tier showcase featuring featured live deployments (`Incident Pulse`, `GuardPost`, `Nexus 3D`, `CineMetrics`) and agentic AI architecture builds (`GitSuture`, `REVERSE.ENG`) with custom inline SVG data-flow diagrams (`viewBox="0 0 400 160"`) and keyboard-accessible slide-over engineering case study drawers.
- **Engineering Telemetry & Timeline:** 3-semester academic record (`9.11 / 10` CGPA average @ TCET Mumbai; 93rd percentile MHT-CET), hackathon milestones (`#6 Top 10` with `98/100` at ORCHESTRATE, CodeStorm Hackathon at IGDTUW), core operating principles, bento stack matrix, and ACM TCET (`Zephyr 2026`) leadership timeline.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework & Build** | React `19.3`, Vite `8.4`, `@vitejs/plugin-react` |
| **Styling & Typography** | Tailwind CSS `v4` (`@tailwindcss/vite`), `Syne`, `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` |
| **Motion & Icons** | Framer Motion `15.0` (`MotionConfig reducedMotion="user"`), Lucide Icons (`lucide-react`) |
| **Linting** | `oxlint` |

---

## Project Structure

```text
├── public/
│   ├── chinu.jpeg                 # Hero Architectural Dossier portrait
│   └── Sahil_Tiwari_Resume.pdf    # Direct download resume PDF
├── src/
│   ├── components/
│   │   ├── Preloader.jsx          # 000 -> 100% terminal boot curtain
│   │   ├── Navbar.jsx             # Sticky bar + live IST clock + Copy Email
│   │   ├── Hero.jsx               # Editorial split + Dossier card + Quick-Actions
│   │   ├── About.jsx              # Plot twist + Telemetry node graph + Operating principles
│   │   ├── Projects.jsx           # Filterable showcase + Compact builds row
│   │   ├── ProjectDiagram.jsx     # Inline SVG architecture flow diagrams
│   │   ├── ProjectDrawer.jsx      # Slide-over case study architecture drawer
│   │   ├── Skills.jsx             # 4-category interactive bento matrix
│   │   ├── Timeline.jsx           # Step 01 -> Extra Step -> Future Step roadmap
│   │   ├── Footer.jsx             # Terminal handshake + Recruiter quick-actions
│   │   └── KineticMarqueeButton.jsx
│   └── data/
│       └── portfolioData.js       # Profile, projects, case studies, skills, timeline
├── index.html                     # SEO, Open Graph metadata & inline ST SVG favicon
└── vite.config.js
```

---

## Local Setup & Deployment

```bash
git clone https://github.com/lamesahil/portfolio.git
cd portfolio
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

> **Asset Customization:** Replace `public/Sahil_Tiwari_Resume.pdf` or `public/chinu.jpeg` in-place (keeping the filenames) to update the downloadable resume or Hero dossier portrait without modifying component imports.

---

## Connect

- **Live Site:** https://lamesahil.vercel.app/
- **GitHub:** https://github.com/lamesahil
- **Technical Blog:** https://sahillog.me
- **Email:** `iamsahilt20@gmail.com`
