import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, GitBranch, Layers } from 'lucide-react';
import {
  EASE_OUT_CUBIC,
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
  REPO_ONLY_PROJECTS,
} from '../data/portfolioData';
import ProjectDiagram from './ProjectDiagram';
import ProjectDrawer from './ProjectDrawer';

/**
 * Standardized 2-column Live Deployed Project Card matching the exact
 * Incident Pulse editorial blueprint template.
 */
function FeaturedProjectCard({ project, onSelect }) {
  const shouldReduceMotion = useReducedMotion();

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(project);
    }
  };

  return (
    <motion.article
      layout
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${project.title} architecture case study`}
      onClick={() => onSelect(project)}
      onKeyDown={handleCardKeyDown}
      initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: EASE_OUT_CUBIC }}
      className="group grid cursor-pointer overflow-hidden border border-[#27272E] bg-[#141418] transition-colors duration-150 hover:border-[#D4FF00] lg:grid-cols-12"
    >
      {/* Left Panel */}
      <div className="flex flex-col justify-between border-b border-[#27272E] bg-[#0B0B0D] p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
        <div className="mb-4 flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.04em]">
          <span className="text-[#8E8E98]">{project.superLabel}</span>
          <span className="font-mono text-lg font-medium tabular-nums text-[#D4FF00]">
            {project.index}
          </span>
        </div>

        <div className="aspect-[5/2] w-full overflow-hidden border border-[#27272E] transition-colors duration-150 group-hover:border-[#D4FF00]/60">
          <ProjectDiagram type={project.diagramType} />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.04em] text-[#8E8E98]">
          <span>{project.meta}</span>
          <span className="border border-[#27272E] bg-[#141418] px-2 py-1 text-[#D4FF00]">
            {project.badge}
          </span>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex flex-col justify-between gap-6 p-6 lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h3 className="display-heading text-2xl text-[#D4FF00] sm:text-4xl">
              {project.title}
            </h3>
            <span className="font-mono text-xs uppercase tracking-[0.04em] text-[#8E8E98]">
              [{project.categories[0]}]
            </span>
          </div>

          <p className="mt-3 text-base font-medium text-[#F4F4F0] sm:text-lg">
            {project.pitch}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#8E8E98] sm:text-base">
            {project.details}
          </p>

          {project.highlights && (
            <ul className="mt-4 space-y-1.5 border-l border-[#27272E] pl-3.5 text-xs leading-relaxed text-[#F4F4F0]/90 sm:text-sm">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D4FF00]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-[#27272E] pt-5">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[#27272E] bg-[#0B0B0D] px-2.5 py-1 font-mono text-xs text-[#8E8E98]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Bottom Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#D4FF00]">
              <span>[ VIEW ARCHITECTURE</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
              <span>]</span>
            </span>

            <div className="flex shrink-0 flex-wrap gap-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#D4FF00] bg-[#D4FF00] px-4 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#0B0B0D] transition-colors duration-150 hover:border-[#F4F4F0] hover:bg-[#F4F4F0]"
              >
                <span>LAUNCH LIVE APP</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#27272E] bg-[#0B0B0D] px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00]"
                >
                  <span>GITHUB REPO</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * TIER 2 Card: Repo-Only & Architecture Systems (no public live hosted URL).
 * Clicking opens the Case Study Drawer; secondary button links directly to GitHub.
 */
function RepoProjectCard({ project, onSelect }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(project);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${project.title} architecture case study`}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      className="group flex cursor-pointer flex-col justify-between border border-[#27272E] bg-[#141418] p-6 transition-colors duration-150 hover:border-[#D4FF00]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase text-[#8E8E98]">
          <span className="tabular-nums text-[#D4FF00]">{project.superLabel}</span>
          <span className="border border-[#27272E] bg-[#0B0B0D] px-2 py-0.5 text-[11px] text-[#F4F4F0]">
            {project.badge}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-tight text-[#D4FF00]">
          {project.title}
        </h3>

        <p className="mt-1.5 text-sm font-medium text-[#F4F4F0]">
          {project.pitch}
        </p>

        <p className="mt-2 text-xs leading-relaxed text-[#8E8E98] sm:text-sm">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-[#27272E] bg-[#0B0B0D] px-2 py-1 font-mono text-[11px] text-[#8E8E98]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#27272E] pt-4">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#D4FF00]">
          <span>[ VIEW ARCHITECTURE</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
            strokeWidth={1.5}
          />
          <span>]</span>
        </span>

        <div className="flex shrink-0 flex-wrap gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#D4FF00] bg-[#D4FF00] px-3.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#0B0B0D] transition-colors duration-150 hover:border-[#F4F4F0] hover:bg-[#F4F4F0]"
            >
              <span>LIVE APP</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          )}

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#27272E] bg-[#0B0B0D] px-3.5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00]"
          >
            <span>{project.repoLabel || 'GITHUB REPO'}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredLive =
    activeCategory === 'ALL'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.categories.includes(activeCategory));

  const filteredRepos =
    activeCategory === 'ALL'
      ? REPO_ONLY_PROJECTS
      : REPO_ONLY_PROJECTS.filter((p) => p.categories.includes(activeCategory));

  return (
    <section
      id="work"
      className="relative border-b border-[#27272E] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Category Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#27272E] pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
              <GitBranch className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>02 // FEATURED WORK — &quot;MY GIT PUSHES&quot;</span>
            </div>
            <h2 className="display-heading text-[clamp(2.2rem,5.5vw,4.5rem)] text-[#F4F4F0]">
              SHIPPED SYSTEMS
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[44px] border px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.04em] transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'border-[#D4FF00] text-[#0B0B0D]'
                      : 'border-[#27272E] bg-[#141418] text-[#8E8E98] hover:border-[#D4FF00] hover:text-[#F4F4F0]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ duration: 0.22, ease: EASE_OUT_CUBIC }}
                      className="absolute inset-0 bg-[#D4FF00]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TIER 1: LIVE DEPLOYED SYSTEMS */}
        {filteredLive.length > 0 && (
          <div>
            <div className="mb-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
              <span className="flex items-center gap-2 text-[#F4F4F0]">
                <span className="inline-block h-2 w-2 bg-[#FF5E1A]" />
                <span>LIVE DEPLOYED SYSTEMS</span>
              </span>
              <span className="tabular-nums text-[#D4FF00]">
                {String(filteredLive.length).padStart(2, '0')} PRODUCTION URLS
              </span>
            </div>

            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredLive.map((project) => (
                  <FeaturedProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* TIER 2: REPO-ONLY & SYSTEMS ARCHIVES */}
        {filteredRepos.length > 0 && (
          <div className={filteredLive.length > 0 ? 'mt-14' : ''}>
            <div className="mb-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
              <span className="flex items-center gap-2 text-[#F4F4F0]">
                <Layers className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
                <span>AGENTIC AI &amp; ARCHITECTURE BUILDS</span>
              </span>
              <span className="tabular-nums">
                {String(filteredRepos.length).padStart(2, '0')} BUILDS
              </span>
            </div>

            <div
              className={`grid gap-4 ${
                filteredRepos.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'
              }`}
            >
              {filteredRepos.map((repoProject) => (
                <RepoProjectCard
                  key={repoProject.id}
                  project={repoProject}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Case Study Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
