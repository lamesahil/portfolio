import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Check,
  Copy,
  ArrowUpRight,
  MapPin,
  Mail,
  Download,
  BookOpen,
} from 'lucide-react';
import { EASE_OUT_CUBIC, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [resumeToast, setResumeToast] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = PROFILE.mailtoHref;
    }
  };

  const handleResumeDownload = () => {
    setResumeToast(true);
    setTimeout(() => setResumeToast(false), 2400);
  };

  return (
    <footer
      id="contact"
      className="relative px-4 pb-12 pt-20 sm:px-6 sm:pt-24 lg:px-8 lg:pt-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Tag */}
        <div className="mb-8 flex items-center justify-between border-b border-[#27272E] pb-4 font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
          <span className="flex items-center gap-2 text-[#F4F4F0]">
            <span className="inline-block h-2 w-2 bg-[#FF5E1A]" />
            <span>05 // TERMINAL HANDSHAKE</span>
          </span>
          <span>OPEN TO SWE / AI INTERNSHIPS</span>
        </div>

        {/* Giant Display Closing Text */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: EASE_OUT_CUBIC }}
        >
          <h2 className="display-heading text-[clamp(2.25rem,7vw,6.25rem)] text-[#F4F4F0]">
            <span className="block">YOU REACHED THE FOOTER.</span>
            <span className="mt-1 block text-[#D4FF00]">
              WHEN WILL YOU REACH ME?
            </span>
          </h2>
        </motion.div>

        {/* Recruiter Quick-Action Row */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="group flex min-h-[48px] w-full items-center justify-between gap-4 border border-[#27272E] bg-[#141418] px-4 py-3 text-left font-mono text-sm font-medium text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] sm:w-auto sm:min-w-[320px] cursor-pointer"
          >
            <span className="text-[#F4F4F0] transition-colors duration-150 group-hover:text-[#D4FF00]">
              {PROFILE.email}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-[#27272E] bg-[#0B0B0D] px-2.5 py-1 font-mono text-xs uppercase text-[#8E8E98] transition-colors duration-150 group-hover:border-[#D4FF00] group-hover:text-[#D4FF00]">
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>COPIED ✓</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>COPY</span>
                </>
              )}
            </span>
          </button>

          <a
            href={PROFILE.mailtoHref}
            className="inline-flex min-h-[48px] items-center gap-2 border border-[#D4FF00] bg-[#D4FF00] px-5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#0B0B0D] transition-colors duration-150 hover:border-[#F4F4F0] hover:bg-[#F4F4F0]"
          >
            <Mail className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>COMPOSE EMAIL</span>
          </a>

          <a
            href={PROFILE.resumeHref}
            download={PROFILE.resumeDownloadName}
            onClick={handleResumeDownload}
            className="inline-flex min-h-[48px] items-center gap-2 border border-[#27272E] bg-[#141418] px-5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00]"
          >
            <Download className="h-4 w-4 shrink-0 text-[#D4FF00]" strokeWidth={1.5} />
            <span>DOWNLOAD RESUME</span>
          </a>

          <AnimatePresence>
            {copied && (
              <motion.div
                role="status"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.16, ease: EASE_OUT_CUBIC }}
                className="inline-flex min-h-[44px] items-center border border-[#D4FF00] bg-[#D4FF00] px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#0B0B0D]"
              >
                COPIED TO CLIPBOARD ✓
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {resumeToast && (
              <motion.div
                role="status"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.16, ease: EASE_OUT_CUBIC }}
                className="inline-flex min-h-[44px] items-center border border-[#D4FF00] bg-[#D4FF00] px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#0B0B0D]"
              >
                RESUME DOWNLOADED ✓
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Direct Links Bar */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-[#27272E] pt-8 font-mono text-xs text-[#8E8E98] md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[#F4F4F0] transition-colors duration-150 hover:text-[#D4FF00]"
            >
              <span>GitHub (github.com/lamesahil)</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
            </a>
            <span className="text-[#27272E]">•</span>
            <a
              href={PROFILE.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[#F4F4F0] transition-colors duration-150 hover:text-[#D4FF00]"
            >
              <BookOpen className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
              <span>Blog (sahillog.me)</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
            </a>
            <span className="text-[#27272E]">•</span>
            <span className="inline-flex min-h-[44px] items-center gap-1.5 text-[#F4F4F0]">
              <MapPin className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
              <span>{PROFILE.location}</span>
            </span>
          </div>

          <div>© 2026 SAHIL TIWARI // ARCHITECTURAL TERMINAL EDITION</div>
        </div>
      </div>
    </footer>
  );
}
