import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Download,
  Mail,
} from 'lucide-react';
import { EASE_OUT_CUBIC, HERO_HEADLINES, PROFILE } from '../data/portfolioData';
import KineticMarqueeButton from './KineticMarqueeButton';

export default function Hero({ ready }) {
  const shouldReduceMotion = useReducedMotion();
  const [resumeToast, setResumeToast] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleResumeDownload = () => {
    setResumeToast(true);
    setTimeout(() => setResumeToast(false), 2600);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = PROFILE.mailtoHref;
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-64px)] flex-col justify-between border-b border-[#27272E] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        {/* Asymmetric 2-Column Split */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typography, Bio, CTAs & Recruiter Quick-Action Row */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {/* Top Micro-Badge */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.99, y: 6 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.3, ease: EASE_OUT_CUBIC }}
              className="mb-6 inline-flex w-fit max-w-full items-center gap-2 border border-[#27272E] bg-[#141418] px-3 py-2 font-mono text-[11px] uppercase leading-snug tracking-[0.04em] text-[#F4F4F0] sm:text-xs"
            >
              <span className="inline-block h-2 w-2 shrink-0 bg-[#FF5E1A]" />
              <span>{PROFILE.microBadge}</span>
            </motion.div>

            {/* Giant 3-Line Stacked Headline */}
            <h1 className="display-heading flex flex-col gap-1 text-[clamp(2.2rem,6vw,5.75rem)] text-[#F4F4F0]">
              {HERO_HEADLINES.map((line, index) => (
                <span key={line} className="block overflow-hidden py-0.5">
                  <motion.span
                    className={`block ${index === 2 ? 'text-[#D4FF00]' : 'text-[#F4F4F0]'}`}
                    initial={shouldReduceMotion ? false : { y: '100%' }}
                    animate={ready ? { y: '0%' } : undefined}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + index * 0.05,
                      ease: EASE_OUT_CUBIC,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Sub-headline */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0.99, y: 8 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.35, delay: 0.2, ease: EASE_OUT_CUBIC }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#8E8E98] sm:text-lg"
            >
              <span className="font-mono font-medium uppercase text-[#F4F4F0]">
                {PROFILE.name} ({PROFILE.handle})
              </span>{' '}
              — Full-Stack MERN &amp; Agentic AI Developer turning raw ideas into
              deployed systems.
            </motion.p>

            {/* Primary Action Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <KineticMarqueeButton
                href="#work"
                variant="primary"
                marqueeText="EXPLORE SHIPPED WORK"
                className="w-full sm:w-auto"
              >
                EXPLORE SHIPPED WORK
              </KineticMarqueeButton>

              <a
                href={PROFILE.resumeHref}
                download={PROFILE.resumeDownloadName}
                onClick={handleResumeDownload}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 border border-[#27272E] bg-[#141418] px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00] sm:flex-initial"
              >
                <Download className="h-4 w-4 shrink-0 text-[#D4FF00]" strokeWidth={1.5} />
                <span>DOWNLOAD RESUME</span>
              </a>

              <AnimatePresence>
                {resumeToast && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_CUBIC }}
                    className="inline-flex min-h-[44px] items-center border border-[#D4FF00] bg-[#D4FF00] px-3.5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#0B0B0D]"
                  >
                    RESUME DOWNLOADED ✓
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Recruiter Quick-Action Bar */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#27272E] pt-4">
              <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#8E8E98]">
                QUICK ACCESS //
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex min-h-[44px] items-center gap-2 border px-3.5 font-mono text-xs uppercase tracking-[0.04em] transition-colors duration-150 cursor-pointer ${
                  emailCopied
                    ? 'border-[#D4FF00] bg-[#D4FF00] text-[#0B0B0D]'
                    : 'border-[#27272E] bg-[#141418] text-[#F4F4F0] hover:border-[#D4FF00] hover:text-[#D4FF00]'
                }`}
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>COPIED ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
                    <span className="lowercase">{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.mailtoHref}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#27272E] bg-[#141418] px-3.5 font-mono text-xs uppercase tracking-[0.04em] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
                <span>COMPOSE EMAIL</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#27272E] bg-[#141418] px-3.5 font-mono text-xs uppercase tracking-[0.04em] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0 text-[#8E8E98]"
                >
                  <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.31 3.44 9.81 8.21 11.4.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58C20.56 22.3 24 17.8 24 12.5 24 5.87 18.63 0.5 12 0.5z" />
                </svg>
                <span>GITHUB (@lamesahil)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
              </a>

              <a
                href={PROFILE.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#27272E] bg-[#141418] px-3.5 font-mono text-xs uppercase tracking-[0.04em] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00]"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
                <span>BLOG (sahillog.me)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Dossier Card (chinu.jpeg) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT_CUBIC }}
            className="lg:col-span-5"
          >
            <figure className="group relative border border-[#27272E] bg-[#141418] p-3 transition-colors duration-150 hover:border-[#D4FF00]">
              {/* Corner Crosshair Ticks (+) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-2.5 select-none font-mono text-xs leading-none text-[#8E8E98] transition-colors duration-150 group-hover:text-[#D4FF00]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-2.5 select-none font-mono text-xs leading-none text-[#8E8E98] transition-colors duration-150 group-hover:text-[#D4FF00]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -left-2 select-none font-mono text-xs leading-none text-[#8E8E98] transition-colors duration-150 group-hover:text-[#D4FF00]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2 select-none font-mono text-xs leading-none text-[#8E8E98] transition-colors duration-150 group-hover:text-[#D4FF00]"
              >
                +
              </span>

              {/* Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#27272E] bg-[#0B0B0D]">
                <img
                  src="/chinu.jpeg"
                  alt="Sahil Tiwari — Full-Stack MERN and Agentic AI Developer"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top grayscale-[20%] contrast-[1.06] transition-[filter] duration-300 group-hover:grayscale-0 group-hover:contrast-100"
                />

                <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 border border-[#27272E] bg-[#0B0B0D]/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.04em] text-[#F4F4F0]">
                  <span className="inline-block h-1.5 w-1.5 bg-[#FF5E1A]" />
                  <span>DOSSIER // ACTIVE</span>
                </div>
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-2 border-t border-[#27272E] pt-3 font-mono text-[11px] uppercase tracking-[0.04em] tabular-nums text-[#8E8E98] transition-colors duration-150 group-hover:text-[#F4F4F0]">
                <span>{PROFILE.dossierCaption}</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Baseline */}
      <div className="mx-auto mt-10 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-[#27272E] pt-4 font-mono text-xs uppercase tracking-[0.06em] tabular-nums text-[#8E8E98]">
        <span>SCROLL TO INSPECT SHIPPED SYSTEMS</span>
        <span className="text-[#F4F4F0]">TCET MUMBAI • CLASS OF 2028</span>
      </div>
    </section>
  );
}
