import { CheckCircle2, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0A1024] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#060918]/85 text-slate-200 hover:border-purple-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0F1735] via-[#17163E] to-[#080C1F]">
          {!imageFailed ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <Layers className="h-10 w-10 text-purple-300" />
              <p className="mt-2 font-display text-lg font-semibold text-white">
                {project.title}
              </p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1024] via-transparent to-transparent" />
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium text-purple-300">{project.category}</p>
          <h3 id="project-modal-title" className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white">
            {project.title}
          </h3>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
            {project.detailedOverview}
          </p>

          <div className="mt-6 pt-5 border-t border-slate-800/80">
            <h4 className="text-xs font-semibold tracking-wide text-slate-400">
              Key Focus Areas
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-400">Technologies</p>
              <p className="mt-1 font-mono text-xs sm:text-sm text-purple-200">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-700 bg-[#0F1733] px-5 py-2 text-xs font-semibold text-white hover:border-purple-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
