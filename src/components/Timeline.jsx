import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Milestone } from 'lucide-react';
import { EASE_OUT_CUBIC, TIMELINE_STEPS } from '../data/portfolioData';
import KineticMarqueeButton from './KineticMarqueeButton';

export default function Timeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="timeline"
      className="relative border-b border-[#27272E] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#27272E] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
              <Milestone className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>04 // TIMELINE — &quot;HOW I LEVELED UP&quot;</span>
            </div>
            <h2 className="display-heading text-[clamp(2.2rem,5.5vw,4.5rem)] text-[#F4F4F0]">
              PROGRESSION ROADMAP
            </h2>
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.06em] text-[#8E8E98]">
            STEP 01 → EXTRA STEP → FUTURE STEP
          </div>
        </div>

        {/* STEP 01 - STEP 03 */}
        <div className="grid gap-4 lg:grid-cols-3">
          {TIMELINE_STEPS.filter((s) => s.type === 'standard').map((item, idx) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.05,
                ease: EASE_OUT_CUBIC,
              }}
              className="group flex flex-col justify-between border border-[#27272E] bg-[#141418] p-6 transition-colors duration-150 hover:border-[#D4FF00]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#27272E] pb-3 font-mono text-xs uppercase tracking-[0.04em]">
                  <span className="font-medium tabular-nums text-[#D4FF00]">
                    {item.step}
                  </span>
                  <span className="tabular-nums text-[#8E8E98]">{item.period}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-[#F4F4F0] transition-colors duration-150 group-hover:text-[#D4FF00]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#8E8E98]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#27272E] pt-4">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#27272E] bg-[#0B0B0D] px-2.5 py-1 font-mono text-xs text-[#F4F4F0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* EXTRA STEP -> FUTURE STEP */}
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          {TIMELINE_STEPS.filter((s) => s.type !== 'standard').map((item) => {
            if (item.type === 'extra') {
              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.38, ease: EASE_OUT_CUBIC }}
                  className="flex flex-col justify-between border border-[#27272E] bg-[#141418] p-6 transition-colors duration-150 hover:border-[#D4FF00] lg:col-span-5"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#27272E] pb-3 font-mono text-xs uppercase tracking-[0.04em]">
                      <span className="font-medium text-[#F4F4F0]">{item.step}</span>
                      <span className="text-[#8E8E98]">{item.period}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-[#F4F4F0]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#8E8E98]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 border border-[#27272E] bg-[#0B0B0D] px-4 font-mono text-xs font-medium text-[#F4F4F0] transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                      </a>
                    ))}
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0.99, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.38, delay: 0.05, ease: EASE_OUT_CUBIC }}
                className="flex flex-col justify-between border border-[#D4FF00] bg-[#D4FF00] p-6 text-[#0B0B0D] lg:col-span-7"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#0B0B0D]/20 pb-3 font-mono text-xs font-medium uppercase tracking-[0.04em]">
                    <span>{item.step}</span>
                    <span className="bg-[#0B0B0D] px-2.5 py-1 text-[#D4FF00]">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="display-heading mt-4 text-3xl text-[#0B0B0D] sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-[#0B0B0D]/85 sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6">
                  <KineticMarqueeButton
                    href="#contact"
                    variant="secondary"
                    marqueeText={item.ctaLabel}
                    className="w-full border-[#0B0B0D] bg-[#0B0B0D] text-[#D4FF00] hover:bg-[#141418] sm:w-auto"
                  >
                    {item.ctaLabel}
                  </KineticMarqueeButton>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
