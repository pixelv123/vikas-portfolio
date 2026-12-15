import { Building2, GraduationCap, Quote } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            01 · About Me
          </p>
          <h2
            id="about-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
          >
            Driven by curiosity, grounded in building.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Positioning + Academic Details */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <LiquidGlassCard className="p-6 sm:p-7">
              <Quote className="mb-4 h-5 w-5 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
              <blockquote className="text-lg font-medium leading-relaxed tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-xl">
                &ldquo;{PROFILE.positioningQuote}&rdquo;
              </blockquote>
              <p className="mt-4 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                — {PROFILE.name}
              </p>
            </LiquidGlassCard>

            <LiquidGlassCard className="p-6 sm:p-7" delay={0.08}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Academic Background
              </h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="liquid-glass-subtle mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                    <GraduationCap className="h-4 w-4 text-zinc-800 dark:text-zinc-200" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {PROFILE.education}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                      {PROFILE.department}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="liquid-glass-subtle mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                    <Building2 className="h-4 w-4 text-zinc-800 dark:text-zinc-200" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {PROFILE.university}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-zinc-900/10 pt-5 dark:border-white/10">
                <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Core Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.interests.map((interest) => (
                    <span
                      key={interest}
                      className="liquid-glass-subtle rounded-full px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </LiquidGlassCard>
          </div>

          {/* Right Authentic Narrative */}
          <LiquidGlassCard className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7" delay={0.12}>
            <div className="space-y-5">
              <div className="inline-flex items-center rounded-full border border-zinc-900/10 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                {PROFILE.profession}
              </div>

              <div className="space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-3 border-t border-zinc-900/10 pt-6 dark:border-white/10 sm:grid-cols-3">
              <div className="liquid-glass-subtle rounded-2xl p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Mindset
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                  Product-First Builder
                </p>
              </div>
              <div className="liquid-glass-subtle rounded-2xl p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Primary Craft
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                  Android &amp; Modern Web
                </p>
              </div>
              <div className="liquid-glass-subtle rounded-2xl p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Direction
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                  Applied AI &amp; Startups
                </p>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </div>
    </section>
  );
}
