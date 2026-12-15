import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT_CUBIC } from '../data/portfolioData';

const STATUS_LINES = [
  'INITIALIZING LAMESAHIL.OS...',
  'MOUNTING 40PX ARCHITECTURAL GRID...',
  'LOADING DOSSIER & PROJECT TELEMETRY...',
  'SYSTEM READY.',
];

/**
 * Full-screen brutalist boot preloader counting 000 -> 100% in monospace.
 * Auto-dismisses after 1.6s or immediately when clicking [ ENTER SYSTEM ].
 */
export default function Preloader({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(() => (shouldReduceMotion ? 100 : 0));
  const [exiting, setExiting] = useState(false);

  const triggerExit = () => {
    setExiting((prev) => (prev ? prev : true));
  };

  useEffect(() => {
    if (shouldReduceMotion) {
      const fastTimer = setTimeout(() => triggerExit(), 350);
      return () => clearTimeout(fastTimer);
    }

    const startTime = performance.now();
    const countDuration = 1150;
    let rafId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / countDuration, 1);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const autoDismissTimer = setTimeout(() => {
      triggerExit();
    }, 1600);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(autoDismissTimer);
    };
  }, [shouldReduceMotion]);

  const statusIdx =
    progress < 30 ? 0 : progress < 65 ? 1 : progress < 95 ? 2 : 3;

  const formattedCount = String(progress).padStart(3, '0');

  return (
    <motion.div
      role="dialog"
      aria-label="System boot preloader"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={
        exiting
          ? { clipPath: 'inset(0% 0% 100% 0%)' }
          : { clipPath: 'inset(0% 0% 0% 0%)' }
      }
      transition={{
        duration: shouldReduceMotion ? 0.15 : 0.5,
        ease: EASE_OUT_CUBIC,
      }}
      onAnimationComplete={() => {
        if (exiting) onComplete?.();
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0D] p-6 text-[#F4F4F0] sm:p-12"
    >
      <div className="architectural-grid pointer-events-none absolute inset-0" />

      {/* Top Header Strip */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#27272E] pb-4 font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
        <span className="flex items-center gap-2 text-[#F4F4F0]">
          <span className="inline-block h-2 w-2 bg-[#FF5E1A]" />
          <span>LAMESAHIL.OS // KERNEL v2026</span>
        </span>
        <span>TCET MUMBAI • B.E. IT</span>
      </div>

      {/* Center Monospace Counter */}
      <div className="relative z-10 my-auto flex flex-col items-start gap-6">
        <div className="font-mono text-xs uppercase tracking-[0.06em] text-[#D4FF00]">
          {STATUS_LINES[statusIdx]}
        </div>

        <div className="flex w-full flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className="font-mono text-6xl font-bold tabular-nums tracking-tight text-[#F4F4F0] sm:text-8xl md:text-9xl">
              {formattedCount}
              <span className="text-[#D4FF00]">%</span>
            </span>
            <button
              type="button"
              onClick={triggerExit}
              className="border border-[#D4FF00] bg-[#141418] px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#D4FF00] transition-colors duration-150 hover:bg-[#D4FF00] hover:text-[#0B0B0D] cursor-pointer"
            >
              [ ENTER SYSTEM ]
            </button>
          </div>

          <div className="h-2 w-full border border-[#27272E] bg-[#141418]">
            <div
              className="h-full bg-[#D4FF00] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Terminal Metadata */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#27272E] pt-4 font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
        <span>ARCHITECTURAL BLUEPRINT // TERMINAL-BRUTALIST</span>
        <span>AUTO-DISMISS 1.6S</span>
      </div>
    </motion.div>
  );
}
