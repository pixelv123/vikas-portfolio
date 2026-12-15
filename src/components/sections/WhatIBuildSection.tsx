import { Cpu, Layout, MonitorSmartphone, Palette } from 'lucide-react';
import { WHAT_I_BUILD } from '../../data/skills';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

const SERVICE_ICONS: Record<string, typeof MonitorSmartphone> = {
  'android-apps': MonitorSmartphone,
  'web-dev': Layout,
  'ui-ux': Palette,
  'ai-solutions': Cpu,
};

export function WhatIBuildSection() {
  return (
    <section id="build" aria-labelledby="build-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              04 · What I Build
            </p>
            <h2
              id="build-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
            >
              Areas of interest &amp; development work.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Domains I actively study, prototype in, and explore through personal projects and university work.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {WHAT_I_BUILD.map((area, index) => {
            const Icon = SERVICE_ICONS[area.id] ?? Cpu;
            return (
              <LiquidGlassCard key={area.id} interactive delay={index * 0.06} className="p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between">
                  <div className="liquid-glass-subtle flex h-11 w-11 items-center justify-center rounded-2xl">
                    <Icon className="h-5 w-5 text-zinc-950 dark:text-white" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {area.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="liquid-glass-subtle rounded-full px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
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
