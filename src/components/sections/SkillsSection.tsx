import { Code2, Globe, Smartphone, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skills';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  'app-development': Smartphone,
  'web-development': Globe,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              02 · Skills &amp; Stack
            </p>
            <h2
              id="skills-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
            >
              Technologies I build and learn with.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
            Organized by domain — focusing on real hands-on usage rather than arbitrary skill percentages.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <LiquidGlassCard key={category.id} interactive delay={index * 0.06} className="p-6 sm:p-7">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="liquid-glass-subtle flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
                    <Icon className="h-4.5 w-4.5 text-zinc-900 dark:text-white" aria-hidden="true" />
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="liquid-glass-subtle group rounded-2xl px-3.5 py-3 transition-colors hover:border-zinc-900/20 dark:hover:border-white/25"
                    >
                      <p className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                        {skill.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </LiquidGlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
