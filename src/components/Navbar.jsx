import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Menu, X, Terminal } from 'lucide-react';
import { EASE_OUT_CUBIC, PROFILE } from '../data/portfolioData';

function getISTClockAndStatus() {
  const now = new Date();
  const timeString = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const hour = Number(
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      hour12: false,
    }).format(now)
  );

  let status = 'Grinding C++ DSA & Shipping Code';
  let isLive = true;

  if (hour >= 9 && hour < 17) {
    status = 'In Lectures @ TCET';
    isLive = true;
  } else if (hour >= 1 && hour < 7) {
    status = 'Recharging (Offline)';
    isLive = false;
  }

  return { timeString, status, isLive };
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Story', href: '#story' },
  { label: 'Stack', href: '#stack' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [clock, setClock] = useState(() => getISTClockAndStatus());
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setClock(getISTClockAndStatus());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#27272E] bg-[#0B0B0D]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#F4F4F0] transition-colors duration-150 hover:text-[#D4FF00]"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#27272E] bg-[#141418] text-[#8E8E98] transition-colors duration-150 group-hover:border-[#D4FF00] group-hover:text-[#D4FF00]">
            <Terminal className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <span>{PROFILE.brand}</span>
        </a>

        {/* Center: Live IST Clock + Dynamic Status Pill */}
        <div className="hidden items-center gap-3 border border-[#27272E] bg-[#141418] px-3 py-1.5 font-mono text-xs md:flex">
          <span className="text-[#8E8E98]">
            {PROFILE.shortLocation}{' '}
            <span className="tabular-nums text-[#F4F4F0]">{clock.timeString} IST</span>
          </span>
          <span className="h-3 w-px bg-[#27272E]" />
          <span className="flex items-center gap-2 text-[#F4F4F0]">
            <span
              className={`inline-block h-2 w-2 ${
                clock.isLive ? 'bg-[#FF5E1A]' : 'bg-[#8E8E98]'
              }`}
            />
            <span>{clock.status}</span>
          </span>
        </div>

        {/* Right: Quick Nav + Copy Email Pill */}
        <div className="flex items-center gap-2">
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98] transition-colors duration-150 hover:text-[#D4FF00]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleCopyEmail}
            title={`Copy ${PROFILE.email}`}
            className={`inline-flex min-h-[44px] items-center gap-2 border px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors duration-150 cursor-pointer ${
              copied
                ? 'border-[#D4FF00] bg-[#D4FF00] text-[#0B0B0D]'
                : 'border-[#27272E] bg-[#141418] text-[#F4F4F0] hover:border-[#D4FF00] hover:text-[#D4FF00]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>Copied ✓</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0 text-[#8E8E98]" strokeWidth={1.5} />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#27272E] bg-[#141418] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT_CUBIC }}
            className="border-b border-[#27272E] bg-[#141418] lg:hidden"
          >
            <div className="flex flex-col gap-3 px-4 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border border-[#27272E] bg-[#0B0B0D] px-3 py-2 font-mono text-xs md:hidden">
                <span className="tabular-nums text-[#8E8E98]">
                  {PROFILE.shortLocation} • {clock.timeString} IST
                </span>
                <span className="flex items-center gap-2 text-[#F4F4F0]">
                  <span
                    className={`inline-block h-2 w-2 ${
                      clock.isLive ? 'bg-[#FF5E1A]' : 'bg-[#8E8E98]'
                    }`}
                  />
                  <span>{clock.status}</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="border border-[#27272E] bg-[#0B0B0D] px-3 py-2.5 font-mono text-xs uppercase tracking-[0.06em] text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
