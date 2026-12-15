import { motion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

interface NotFoundPageProps {
  path: string;
}

export function NotFoundPage({ path }: NotFoundPageProps) {
  const { navigate, navigateToSection } = useRouter();

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[78vh] items-center justify-center px-4 pt-24 pb-16 sm:px-6"
    >
      <div className="liquid-glass max-w-lg rounded-[2rem] p-8 text-center sm:p-10">
        <div className="liquid-glass-subtle mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl">
          <Compass className="h-6 w-6 text-zinc-900 dark:text-white" aria-hidden="true" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
          Page not found.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          The path <code className="rounded bg-zinc-900/10 px-1.5 py-0.5 text-xs dark:bg-white/10">{path}</code> doesn&apos;t exist in this portfolio.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => navigateToSection('projects')}
            className="liquid-glass-subtle rounded-full px-5 py-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-200"
          >
            Browse Projects
          </button>
        </div>
      </div>
    </motion.section>
  );
}
