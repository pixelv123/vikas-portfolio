import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, ExternalLink, FolderGit2, Instagram, Layers, RotateCcw } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { useRouter } from '../../context/RouterContext';
import type { ProjectCategory, ProjectStatus } from '../../types/portfolio';
import { ProjectPreviewPlaceholder } from '../ui/ProjectPreviewPlaceholder';

const STATUS_FILTERS: Array<'All' | ProjectStatus> = ['All', 'Prototype', 'Concept', 'Completed'];
const CATEGORY_FILTERS: Array<'All' | ProjectCategory> = ['All', 'Android', 'AI', 'Platform'];

function statusBadgeClasses(status: ProjectStatus): string {
  switch (status) {
    case 'Completed':
      return 'border-zinc-900 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950';
    case 'Prototype':
      return 'border-zinc-900/25 bg-zinc-900/10 text-zinc-950 dark:border-white/30 dark:bg-white/15 dark:text-white';
    case 'Concept':
      return 'border-zinc-900/12 bg-white/60 text-zinc-700 dark:border-white/12 dark:bg-white/[0.05] dark:text-zinc-300';
  }
}

export function ProjectsSection() {
  const { navigate } = useRouter();
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'All' || project.categories.includes(categoryFilter);
      return matchesStatus && matchesCategory;
    });
  }, [statusFilter, categoryFilter]);

  const resetFilters = () => {
    setStatusFilter('All');
    setCategoryFilter('All');
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              03 · Featured Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
            >
              Product ideas, prototypes &amp; concepts.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              Selected product concepts and active prototypes exploring Android, collaboration, and AI-assisted workflows.
            </p>
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div className="liquid-glass mb-8 flex flex-col gap-4 rounded-3xl p-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Status filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by project status">
            {STATUS_FILTERS.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  aria-pressed={active}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'text-white dark:text-zinc-950'
                      : 'text-zinc-600 hover:bg-zinc-900/[0.06] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-status-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-zinc-950 dark:bg-white"
                    />
                  )}
                  <span className="relative z-10">{status}</span>
                </button>
              );
            })}
          </div>

          {/* Domain filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by domain">
            <span className="mr-1 hidden items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 sm:inline-flex">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Track:</span>
            </span>
            {CATEGORY_FILTERS.map((category) => {
              const active = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCategoryFilter(category)}
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                    active
                      ? 'border-zinc-900 bg-zinc-900/10 text-zinc-950 dark:border-white/40 dark:bg-white/15 dark:text-white'
                      : 'border-zinc-900/10 bg-transparent text-zinc-600 hover:border-zinc-900/25 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="liquid-glass rounded-3xl p-10 text-center">
            <p className="text-base font-medium text-zinc-900 dark:text-white">
              No projects match &ldquo;{statusFilter}&rdquo; + &ldquo;{categoryFilter}&rdquo; right now.
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {statusFilter === 'Completed'
                ? 'Projects are currently marked honestly as Prototype or Concept until finished builds and verified links are added.'
                : 'Try switching filters to view all current prototypes and concepts.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.97, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                  whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="liquid-glass liquid-glass-interactive group flex flex-col justify-between rounded-3xl p-5"
                >
                  <div>
                    <ProjectPreviewPlaceholder
                      screenshotUrl={project.screenshotUrl}
                      screenshotAlt={project.screenshotAlt}
                      imageFit={project.imageFit}
                      imageSurface={project.imageSurface}
                      wireframeKind={project.wireframeKind}
                      title={project.title}
                      compact
                    />

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusBadgeClasses(
                          project.status
                        )}`}
                      >
                        {project.status}
                      </span>

                      <div className="flex flex-wrap gap-1.5">
                        {project.categories.map((cat) => (
                          <span
                            key={cat}
                            className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.exploredStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="liquid-glass-subtle rounded-full px-2.5 py-0.5 text-[11px] text-zinc-700 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 border-t border-zinc-900/10 pt-4 dark:border-white/10">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/projects/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-all hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
                      >
                        <span>Project Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="liquid-glass-subtle inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-zinc-800 hover:border-zinc-900/25 dark:text-zinc-200 dark:hover:border-white/25"
                          >
                            <FolderGit2 className="h-3 w-3" aria-hidden="true" />
                            <span>Code</span>
                          </a>
                        ) : null}

                        {project.socialUrl ? (
                          <a
                            href={project.socialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} Instagram`}
                            title={project.socialLabel || 'Instagram'}
                            className="liquid-glass-subtle inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-zinc-800 hover:border-zinc-900/25 dark:text-zinc-200 dark:hover:border-white/25"
                          >
                            <Instagram className="h-3 w-3" aria-hidden="true" />
                            <span>IG</span>
                          </a>
                        ) : null}

                        {project.apkUrl ? (
                          <a
                            href={project.apkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Download ${project.title} APK`}
                            title={project.apkLabel || 'Download APK'}
                            className="liquid-glass-subtle inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-zinc-800 hover:border-zinc-900/25 dark:text-zinc-200 dark:hover:border-white/25"
                          >
                            <Download className="h-3 w-3" aria-hidden="true" />
                            <span>APK</span>
                          </a>
                        ) : null}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="liquid-glass-subtle inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-zinc-800 hover:border-zinc-900/25 dark:text-zinc-200 dark:hover:border-white/25"
                          >
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
