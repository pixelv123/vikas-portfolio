import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  FolderGit2,
  Info,
  Instagram,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useRouter } from '../context/RouterContext';
import { LiquidGlassCard } from '../components/ui/LiquidGlassCard';
import { ProjectPreviewPlaceholder } from '../components/ui/ProjectPreviewPlaceholder';

interface ProjectDetailPageProps {
  slug: string;
}

export function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const { navigate, navigateToSection } = useRouter();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index];

  if (!project) {
    return null;
  }

  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="pt-28 pb-24 sm:pt-36"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <button
          type="button"
          onClick={() => navigateToSection('projects')}
          className="liquid-glass-subtle mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-zinc-800 transition-transform hover:-translate-x-0.5 dark:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to All Projects</span>
        </button>

        {/* Project Hero Header */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-zinc-900/20 bg-zinc-950 px-3 py-1 text-xs font-medium text-white dark:border-white/25 dark:bg-white dark:text-zinc-950">
              {project.status}
            </span>
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="liquid-glass-subtle rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-300"
              >
                {cat}
              </span>
            ))}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            {project.tagline}
          </p>
        </div>

        {/* Visual Showcase */}
        <LiquidGlassCard className="mb-8 p-4 sm:p-5">
          <ProjectPreviewPlaceholder
            screenshotUrl={project.screenshotUrl}
            screenshotAlt={project.screenshotAlt}
            imageFit={project.imageFit}
            imageSurface={project.imageSurface}
            wireframeKind={project.wireframeKind}
            title={project.title}
          />
          {project.galleryImages && project.galleryImages.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.galleryImages.map((img) => (
                <figure
                  key={img.url}
                  className="liquid-glass-subtle overflow-hidden rounded-2xl border border-zinc-900/10 p-2 dark:border-white/10"
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    loading="lazy"
                    className="h-48 w-full rounded-xl object-cover"
                  />
                  {img.caption ? (
                    <figcaption className="mt-2 px-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {img.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          ) : null}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {project.screenshotUrl
                  ? `${project.title} · ${project.status} Preview`
                  : `${project.title} · Concept Wireframe`}
              </span>
            </div>

            {(project.githubUrl || project.apkUrl || project.socialUrl || project.liveUrl) ? (
              <div className="flex flex-wrap items-center gap-2.5">
                {project.apkUrl ? (
                  <a
                    href={project.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.apkLabel || 'Download APK'}</span>
                  </a>
                ) : null}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View GitHub Repo</span>
                  </a>
                ) : null}

                {project.socialUrl ? (
                  <a
                    href={project.socialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-900/25 dark:text-white dark:hover:border-white/25"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.socialLabel || 'Instagram'}</span>
                  </a>
                ) : null}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-zinc-900 dark:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </LiquidGlassCard>

        {/* Detailed Breakdown */}
        <div className="grid gap-6 md:grid-cols-2">
          <LiquidGlassCard className="p-6 sm:p-7">
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              Problem &amp; Context
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {project.problemStatement}
            </p>
          </LiquidGlassCard>

          <LiquidGlassCard className="p-6 sm:p-7" delay={0.06}>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              Vision &amp; Scope
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {project.visionAndScope}
            </p>
          </LiquidGlassCard>

          <LiquidGlassCard className="p-6 sm:p-7" delay={0.1}>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              Planned Capabilities
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.keyCapabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900 dark:text-white"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </LiquidGlassCard>

          <LiquidGlassCard className="p-6 sm:p-7" delay={0.14}>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              Explored Technologies
            </h2>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
              Tools, languages, and concepts associated with this project direction.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.exploredStack.map((tech) => (
                <span
                  key={tech}
                  className="liquid-glass-subtle rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </LiquidGlassCard>
        </div>

        {/* Project-to-Project Navigation */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => navigate(`/projects/${prevProject.slug}`)}
            className="liquid-glass liquid-glass-interactive flex items-center justify-between rounded-3xl p-5 text-left"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Previous Project
              </p>
              <p className="mt-1 text-base font-semibold text-zinc-950 dark:text-white">
                {prevProject.title}
              </p>
            </div>
            <ArrowLeft className="h-4 w-4 text-zinc-500" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigate(`/projects/${nextProject.slug}`)}
            className="liquid-glass liquid-glass-interactive flex items-center justify-between rounded-3xl p-5 text-left"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Next Project
              </p>
              <p className="mt-1 text-base font-semibold text-zinc-950 dark:text-white">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
