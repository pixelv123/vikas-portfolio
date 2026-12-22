import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../../data/journey';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

export function JourneySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 55%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="journey" aria-labelledby="journey-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            05 · My Journey
          </p>
          <h2
            id="journey-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
          >
            From curiosity to building digital products.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            A progression of how my interest in software, mobile apps, and AI evolved step by step.
          </p>
        </div>

        <div ref={trackRef} className="relative pl-6 sm:pl-10">
          {/* Hairline vertical track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2.5 top-4 w-px bg-gradient-to-b from-zinc-900/30 via-zinc-900/15 to-transparent dark:from-white/30 dark:via-white/15 sm:left-4"
          />
          {/* Progress line that draws itself as you scroll */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute bottom-4 left-2.5 top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-zinc-950 via-zinc-600 to-zinc-400 dark:from-white dark:via-zinc-300 dark:to-zinc-500 sm:left-4"
          />

          <div className="space-y-5">
            {JOURNEY_MILESTONES.map((item, idx) => (
              <div key={item.step} className="relative">
                {/* Node dot */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: [0, 1.5, 1] }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -left-[1.3rem] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-zinc-900/30 bg-[#fafafa] dark:border-white/40 dark:bg-[#050507] sm:-left-[2.05rem]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-950 dark:bg-white" />
                </motion.span>

                <LiquidGlassCard delay={idx * 0.06} interactive className="p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Step {item.step}
                      </span>
                      <span className="liquid-glass-subtle rounded-full px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                        {item.focusTag}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </LiquidGlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
