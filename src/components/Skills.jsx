import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { EASE_OUT_CUBIC, SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="stack"
      className="relative border-b border-[#27272E] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#27272E] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
              <Cpu className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>03 // TECHNICAL ARSENAL</span>
            </div>
            <h2 className="display-heading text-[clamp(2.2rem,5.5vw,4.5rem)] text-[#F4F4F0]">
              STACK MATRIX
            </h2>
          </div>

          <div className="border border-[#27272E] bg-[#141418] px-3 py-2 font-mono text-xs text-[#8E8E98]">
            {hoveredSkill ? (
              <span>
                Module:{' '}
                <strong className="font-medium text-[#D4FF00]">
                  {hoveredSkill.name}
                </strong>{' '}
                — {hoveredSkill.tag}
              </span>
            ) : (
              <span>Bento matrix • No arbitrary percentage bars</span>
            )}
          </div>
        </div>

        {/* Bento Matrix */}
        <div className="grid gap-4 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.05,
                ease: EASE_OUT_CUBIC,
              }}
              className="flex flex-col justify-between border border-[#27272E] bg-[#141418] p-6 transition-colors duration-150 hover:border-[#D4FF00]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#27272E] pb-3 font-mono text-xs uppercase tracking-[0.04em]">
                  <span className="tabular-nums text-[#D4FF00]">{category.code}</span>
                  <span className="tabular-nums text-[#8E8E98]">
                    {category.items.length} modules
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-[#F4F4F0]">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-[#8E8E98]">{category.subtitle}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setHoveredSkill(item)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onFocus={() => setHoveredSkill(item)}
                    onBlur={() => setHoveredSkill(null)}
                    className="group/chip inline-flex min-h-[44px] items-center gap-2 border border-[#27272E] bg-[#0B0B0D] px-3 font-mono text-xs text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:bg-[#D4FF00] hover:text-[#0B0B0D] cursor-default"
                  >
                    <span>{item.name}</span>
                    <span className="text-[#8E8E98] group-hover/chip:text-[#0B0B0D]/80">
                      [{item.tag}]
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
