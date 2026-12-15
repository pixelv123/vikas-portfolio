import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useRouter } from '../../context/RouterContext';

export function Footer() {
  const { navigate, navigateToSection } = useRouter();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-900/10 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-sm font-semibold tracking-tight text-zinc-950 transition-opacity hover:opacity-75 dark:text-white"
          >
            {PROFILE.name}
          </button>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            {PROFILE.profession} · {PROFILE.location}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            © {currentYear} {PROFILE.name}. Designed &amp; engineered with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {(['about', 'skills', 'projects', 'journey', 'contact'] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => navigateToSection(sec)}
              className="rounded-full px-3 py-1 text-xs font-medium capitalize text-zinc-600 transition-colors hover:bg-zinc-900/[0.06] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
            >
              {sec}
            </button>
          ))}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-transform hover:-translate-y-0.5 dark:text-zinc-200"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
