import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ArrowUpRight, ArrowRight } from 'lucide-react';
import { EASE_OUT_CUBIC } from '../data/portfolioData';
import ProjectDiagram from './ProjectDiagram';

/**
 * Accessible slide-over Architecture Drawer for featured project case studies.
 * Supports ESC close, backdrop click close, body scroll lock, and focus trapping.
 */
export default function ProjectDrawer({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button on open
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_CUBIC }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#0B0B0D]/80 backdrop-blur-sm"
        >
          <motion.aside
            ref={drawerRef}
            initial={shouldReduceMotion ? false : { x: '100%' }}
            animate={{ x: '0%' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.28, ease: EASE_OUT_CUBIC }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#27272E] bg-[#0B0B0D] text-[#F4F4F0]"
          >
            {/* Sticky Drawer Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#27272E] bg-[#141418] px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.06em]">
                <span className="inline-block h-2 w-2 bg-[#FF5E1A]" />
                <span className="text-[#D4FF00]">
                  ARCHITECTURE // {project.index}
                </span>
                <span className="hidden text-[#8E8E98] sm:inline">
                  • {project.meta}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close architecture drawer"
                className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 border border-[#27272E] bg-[#0B0B0D] px-3 font-mono text-xs uppercase text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00] cursor-pointer"
              >
                <span className="hidden sm:inline">ESC</span>
                <X className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-8 p-6 sm:p-8">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
                  {project.superLabel}
                </div>
                <h2
                  id="drawer-project-title"
                  className="display-heading mt-2 text-3xl text-[#F4F4F0] sm:text-5xl"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-base font-medium text-[#D4FF00] sm:text-lg">
                  {project.pitch}
                </p>

                {/* Metrics Strip */}
                {project.caseStudy?.metrics && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.caseStudy.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="border border-[#27272E] bg-[#141418] px-3 py-1.5 font-mono text-xs uppercase tabular-nums text-[#F4F4F0]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Inline SVG Architecture Blueprint */}
              <div className="border border-[#27272E] bg-[#141418] p-4">
                <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
                  <span>SYSTEM TOPOLOGY</span>
                  <span className="text-[#D4FF00]">{project.badge}</span>
                </div>
                <div className="aspect-[5/2] w-full overflow-hidden border border-[#27272E] bg-[#0B0B0D]">
                  <ProjectDiagram type={project.diagramType} />
                </div>
              </div>

              {/* Problem */}
              {project.caseStudy?.problem && (
                <div className="border border-[#27272E] bg-[#141418] p-5">
                  <div className="font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
                    01 // PROBLEM STATEMENT
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F4F4F0] sm:text-base">
                    {project.caseStudy.problem}
                  </p>
                </div>
              )}

              {/* System Pipeline */}
              {project.caseStudy?.pipeline && (
                <div className="border border-[#27272E] bg-[#141418] p-5">
                  <div className="font-mono text-xs uppercase tracking-[0.06em] text-[#D4FF00]">
                    02 // SYSTEM PIPELINE
                  </div>
                  <ol className="mt-4 space-y-2.5">
                    {project.caseStudy.pipeline.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-center gap-3 border border-[#27272E] bg-[#0B0B0D] px-3.5 py-2.5 font-mono text-xs text-[#F4F4F0]"
                      >
                        <span className="tabular-nums text-[#D4FF00]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[#8E8E98]"
                          strokeWidth={1.5}
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Key Engineering Decisions */}
              {project.caseStudy?.decisions && (
                <div className="border border-[#27272E] bg-[#141418] p-5">
                  <div className="font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
                    03 // KEY ENGINEERING DECISIONS
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#8E8E98] sm:text-base">
                    {project.caseStudy.decisions}
                  </p>
                </div>
              )}

              {/* Detailed Architecture Capabilities (when provided) */}
              {project.caseStudy?.architectureHighlights && (
                <div className="border border-[#27272E] bg-[#141418] p-5">
                  <div className="font-mono text-xs uppercase tracking-[0.06em] text-[#D4FF00]">
                    04 // CORE CAPABILITIES &amp; ARCHITECTURE
                  </div>
                  <div className="mt-4 space-y-3">
                    {project.caseStudy.architectureHighlights.map((cap) => (
                      <div
                        key={cap.title}
                        className="border border-[#27272E] bg-[#0B0B0D] p-3.5"
                      >
                        <div className="font-mono text-xs font-medium uppercase tracking-[0.04em] text-[#F4F4F0]">
                          {cap.title}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E98] sm:text-sm">
                          {cap.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Stack + External Links */}
              <div className="space-y-4 border-t border-[#27272E] pt-6">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#27272E] bg-[#141418] px-3 py-1.5 font-mono text-xs text-[#8E8E98]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#D4FF00] bg-[#D4FF00] px-5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#0B0B0D] transition-colors duration-150 hover:border-[#F4F4F0] hover:bg-[#F4F4F0]"
                    >
                      <span>LAUNCH LIVE APP</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[44px] items-center gap-2 border px-5 font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors duration-150 ${
                        project.liveUrl
                          ? 'border-[#27272E] bg-[#141418] text-[#F4F4F0] hover:border-[#D4FF00] hover:text-[#D4FF00]'
                          : 'border-[#D4FF00] bg-[#D4FF00] font-bold text-[#0B0B0D] hover:border-[#F4F4F0] hover:bg-[#F4F4F0]'
                      }`}
                    >
                      <span>{project.repoLabel || 'GITHUB REPO'}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
