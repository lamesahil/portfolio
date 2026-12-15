import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE_OUT_CUBIC } from '../data/portfolioData';

/**
 * Kinetic Marquee Hover Button using GPU-only transform loops and unified easing.
 */
export default function KineticMarqueeButton({
  children,
  marqueeText,
  href,
  onClick,
  variant = 'primary',
  external = false,
  className = '',
  type = 'button',
}) {
  const shouldReduceMotion = useReducedMotion();
  const label = marqueeText || (typeof children === 'string' ? children : 'EXPLORE');

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#D4FF00] text-[#0B0B0D] border-[#D4FF00] hover:bg-[#F4F4F0] hover:border-[#F4F4F0]'
      : 'bg-[#141418] text-[#F4F4F0] border-[#27272E] hover:border-[#D4FF00] hover:text-[#D4FF00]';

  const content = (
    <span className="relative flex w-full items-center justify-center overflow-hidden">
      <span
        className={`flex items-center gap-2 transition-transform duration-200 ease-out ${
          shouldReduceMotion ? '' : 'group-hover:-translate-y-[160%]'
        }`}
      >
        <span>{children}</span>
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.5}
        />
      </span>

      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex translate-y-[160%] items-center whitespace-nowrap transition-transform duration-200 ease-out group-hover:translate-y-0"
        >
          <motion.span
            className="flex items-center gap-4 pr-4"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 4.5,
            }}
          >
            {[0, 1, 2, 3].map((idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                <span>{label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </span>
            ))}
          </motion.span>
        </span>
      )}
    </span>
  );

  const baseClasses = `group relative inline-flex h-12 items-center justify-center border px-5 font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors duration-150 cursor-pointer select-none ${variantClasses} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.14, ease: EASE_OUT_CUBIC }}
        className={baseClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.14, ease: EASE_OUT_CUBIC }}
      className={baseClasses}
    >
      {content}
    </motion.button>
  );
}
