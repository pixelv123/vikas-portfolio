import type { WireframeKind } from '../../types/portfolio';

interface ProjectPreviewPlaceholderProps {
  screenshotUrl: string | null;
  screenshotAlt: string;
  imageFit?: 'cover' | 'contain';
  imageSurface?: 'light' | 'dark';
  wireframeKind: WireframeKind;
  title: string;
  compact?: boolean;
}

function WireframeDiagram({ kind }: { kind: WireframeKind }) {
  switch (kind) {
    case 'mobile-social':
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 p-5">
          <div className="flex h-36 w-24 flex-col justify-between rounded-2xl border border-zinc-900/15 bg-white/60 p-2.5 shadow-sm dark:border-white/15 dark:bg-white/[0.06]">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-zinc-900/20 dark:bg-white/25" />
              <span className="h-1.5 w-10 rounded-full bg-zinc-900/15 dark:bg-white/20" />
            </div>
            <div className="space-y-1.5">
              <div className="h-5 rounded-lg bg-zinc-900/10 dark:bg-white/10" />
              <div className="h-5 rounded-lg bg-zinc-900/10 dark:bg-white/10" />
              <div className="h-5 rounded-lg bg-zinc-900/15 dark:bg-white/20" />
            </div>
            <div className="flex justify-around pt-1">
              <span className="h-1.5 w-3 rounded-full bg-zinc-900/25 dark:bg-white/30" />
              <span className="h-1.5 w-3 rounded-full bg-zinc-900/15 dark:bg-white/15" />
              <span className="h-1.5 w-3 rounded-full bg-zinc-900/15 dark:bg-white/15" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-28 rounded-xl border border-zinc-900/10 bg-white/50 p-2 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1.5 h-1.5 w-14 rounded-full bg-zinc-900/25 dark:bg-white/30" />
              <div className="h-1.5 w-20 rounded-full bg-zinc-900/10 dark:bg-white/15" />
            </div>
            <div className="w-28 rounded-xl border border-zinc-900/10 bg-white/50 p-2 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1.5 h-1.5 w-12 rounded-full bg-zinc-900/25 dark:bg-white/30" />
              <div className="h-1.5 w-16 rounded-full bg-zinc-900/10 dark:bg-white/15" />
            </div>
          </div>
        </div>
      );
    case 'edu-video':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2.5 p-5">
          <div className="flex h-24 w-full items-center justify-center rounded-2xl border border-zinc-900/15 bg-white/60 dark:border-white/15 dark:bg-white/[0.06]">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-900/25 bg-zinc-900/10 dark:border-white/30 dark:bg-white/10">
              <div className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[9px] border-y-transparent border-l-zinc-900/70 dark:border-l-white/80" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-7 rounded-lg border border-zinc-900/10 bg-white/45 dark:border-white/10 dark:bg-white/[0.04]" />
            <div className="h-7 rounded-lg border border-zinc-900/10 bg-white/45 dark:border-white/10 dark:bg-white/[0.04]" />
            <div className="h-7 rounded-lg border border-zinc-900/10 bg-white/45 dark:border-white/10 dark:bg-white/[0.04]" />
          </div>
        </div>
      );
    case 'ai-builder':
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 p-5">
          <div className="flex h-32 flex-1 flex-col justify-between rounded-2xl border border-zinc-900/15 bg-white/60 p-3 dark:border-white/15 dark:bg-white/[0.06]">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-900/35 dark:bg-white/40" />
              <span className="h-2 w-2 rounded-full bg-zinc-900/20 dark:bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-zinc-900/10 dark:bg-white/10" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-3/4 rounded-full bg-zinc-900/25 dark:bg-white/30" />
              <div className="h-1.5 w-1/2 rounded-full bg-zinc-900/15 dark:bg-white/20" />
              <div className="h-1.5 w-5/6 rounded-full bg-zinc-900/10 dark:bg-white/15" />
            </div>
            <div className="h-6 w-full rounded-lg border border-dashed border-zinc-900/20 bg-zinc-900/[0.04] dark:border-white/20 dark:bg-white/[0.04]" />
          </div>
          <div className="h-32 w-20 rounded-2xl border border-zinc-900/15 bg-white/50 p-2.5 dark:border-white/15 dark:bg-white/[0.05]">
            <div className="mb-2 h-8 rounded-lg bg-zinc-900/10 dark:bg-white/15" />
            <div className="space-y-1.5">
              <div className="h-2 rounded bg-zinc-900/15 dark:bg-white/20" />
              <div className="h-2 rounded bg-zinc-900/10 dark:bg-white/10" />
            </div>
          </div>
        </div>
      );
    case 'ai-map':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-5">
          <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-zinc-900/15 bg-white/55 dark:border-white/15 dark:bg-white/[0.05]">
            <svg viewBox="0 0 240 120" className="h-full w-full opacity-75">
              <path
                d="M20 95 C 70 95, 80 35, 130 45 C 165 52, 185 25, 220 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="5 4"
                className="text-zinc-900 dark:text-white"
              />
              <circle cx="24" cy="94" r="5" className="fill-zinc-900 dark:fill-white" />
              <circle cx="218" cy="28" r="5" className="fill-zinc-900 dark:fill-white" />
              <circle
                cx="130"
                cy="45"
                r="10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-zinc-500 dark:text-zinc-400"
              />
            </svg>
          </div>
        </div>
      );
    case 'marketplace':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2.5 p-5">
          <div className="h-7 w-full rounded-full border border-zinc-900/15 bg-white/60 px-3 dark:border-white/15 dark:bg-white/[0.06]" />
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 rounded-xl border border-zinc-900/10 bg-white/50 p-2 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span className="h-5 w-5 shrink-0 rounded-lg bg-zinc-900/15 dark:bg-white/20" />
                <div className="flex-1 space-y-1">
                  <div className="h-1.5 w-3/4 rounded-full bg-zinc-900/20 dark:bg-white/25" />
                  <div className="h-1.5 w-1/2 rounded-full bg-zinc-900/10 dark:bg-white/15" />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'campus-hub':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 p-5">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-xl border border-zinc-900/10 bg-white/55 px-3 py-2 dark:border-white/10 dark:bg-white/[0.05]"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full border border-zinc-900/40 dark:border-white/40" />
                <div className="space-y-1">
                  <div className="h-1.5 w-28 rounded-full bg-zinc-900/25 dark:bg-white/30" />
                  <div className="h-1.5 w-16 rounded-full bg-zinc-900/10 dark:bg-white/15" />
                </div>
              </div>
              <span className="h-4 w-10 rounded-full bg-zinc-900/10 dark:bg-white/10" />
            </div>
          ))}
        </div>
      );
  }
}

export function ProjectPreviewPlaceholder({
  screenshotUrl,
  screenshotAlt,
  imageFit = 'cover',
  imageSurface,
  wireframeKind,
  title,
  compact = false,
}: ProjectPreviewPlaceholderProps) {
  if (screenshotUrl) {
    const surfaceClasses =
      imageSurface === 'light'
        ? 'bg-white'
        : imageSurface === 'dark'
          ? 'bg-black'
          : 'bg-zinc-100 dark:bg-zinc-900';
    const fitClasses =
      imageFit === 'contain' ? 'object-contain p-3' : 'object-cover';

    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-zinc-900/10 dark:border-white/10 ${surfaceClasses} ${
          compact ? 'h-48' : 'h-64 sm:h-80'
        }`}
      >
        <img
          src={screenshotUrl}
          alt={screenshotAlt}
          loading="lazy"
          className={`h-full w-full ${fitClasses} transition-transform duration-500 group-hover:scale-[1.03]`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-zinc-900/10 bg-zinc-100/75 dark:border-white/10 dark:bg-white/[0.03] ${
        compact ? 'h-44' : 'h-64 sm:h-80'
      }`}
    >
      <div className="micro-grid absolute inset-0 opacity-70" />
      <div className="relative z-10 h-full w-full">
        <WireframeDiagram kind={wireframeKind} />
      </div>
      <div className="absolute bottom-2.5 left-3 right-3 z-20 flex items-center justify-between gap-2">
        <span className="rounded-full border border-zinc-900/10 bg-white/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/75 dark:text-zinc-400">
          {title} · Screenshot Placeholder
        </span>
      </div>
    </div>
  );
}
