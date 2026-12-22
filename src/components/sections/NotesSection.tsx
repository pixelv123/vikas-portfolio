import { NotebookPen } from 'lucide-react';
import { NOTES } from '../../data/notes';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

export function NotesSection() {
  if (!NOTES.length) return null;

  return (
    <section id="notes" aria-labelledby="notes-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            06 · Notes
          </p>
          <h2
            id="notes-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
          >
            Learning notes &amp; updates.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {NOTES.map((note, idx) => (
            <LiquidGlassCard key={`${note.title}-${idx}`} delay={idx * 0.07} interactive className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{note.date}</span>
              </div>
              <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                {note.title}
              </h3>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {note.body}
              </p>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
