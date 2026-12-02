import { ArrowUpRight, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

type ProjectFilter = 'All Projects' | ProjectItem['category'];

const PROJECT_FILTERS: ProjectFilter[] = ['All Projects', 'AI & Systems', 'Web Applications'];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All Projects');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All Projects') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-purple-300">Projects</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected Engineering Work
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0B1126] p-1"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProjects.map((project, idx) => {
            const imgFailed = Boolean(failedImages[project.id]);
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1126]/90 hover:border-purple-500/50 transition-colors duration-200"
              >
                {/* 16:9 Media Frame */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} project details`}
                  className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0F1735] via-[#17163E] to-[#080C1F] text-left cursor-pointer"
                >
                  {!imgFailed ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Layers className="h-8 w-8 text-purple-300" />
                      <p className="mt-2 font-display text-lg font-semibold text-white">
                        {project.title}
                      </p>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1126] via-[#0B1126]/25 to-transparent" />
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-purple-300">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-white group-hover:text-purple-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
                    {/* Unboxed Technology Metadata per Zero-Pill Discipline */}
                    <p className="font-mono text-xs text-slate-400 truncate">
                      {project.technologies.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-purple-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
