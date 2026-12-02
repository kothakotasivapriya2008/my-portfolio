import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { CERTIFICATIONS, EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadResume: () => void;
}

export function ResumeModal({ isOpen, onClose, onDownloadResume }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0A1024] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-[#0A1024]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <h3 id="resume-modal-title" className="font-display text-lg font-semibold text-white">
              Resume Preview (Placeholder)
            </h3>
            <p className="text-xs text-slate-400">
              Replace with your final PDF file when available
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F1733] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-purple-500 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:from-purple-500 hover:to-indigo-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#0F1733] text-slate-300 hover:border-purple-500 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div className="p-6 sm:p-8">
          <div className="rounded-xl bg-white p-6 sm:p-10 text-slate-900 shadow-sm">
            <div className="border-b border-slate-200 pb-5">
              <h4 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                {PROFILE.name}
              </h4>
              <p className="mt-1 text-sm font-medium text-purple-700">
                {PROFILE.title}
              </p>
              <p className="mt-2 text-xs text-slate-600">
                {PROFILE.contact.email} · {PROFILE.contact.location} · GitHub: kothakotasivapriya2008
              </p>
            </div>

            <div className="mt-5">
              <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500">
                Summary
              </h5>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {PROFILE.about}
              </p>
            </div>

            <div className="mt-6">
              <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500">
                Education
              </h5>
              <div className="mt-2 space-y-2.5">
                {EDUCATION.map((edu) => (
                  <div key={edu.id}>
                    <p className="text-sm font-semibold text-slate-900">{edu.degree}</p>
                    <p className="text-xs text-slate-600">
                      {edu.institution}, {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500">
                Technical Skills
              </h5>
              <p className="mt-2 text-sm text-slate-700">
                {SKILLS.map((s) => s.name).join(' · ')}
              </p>
            </div>

            <div className="mt-6">
              <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500">
                Projects
              </h5>
              <div className="mt-2 space-y-3">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <p className="text-sm font-semibold text-slate-900">
                      {project.title}
                    </p>
                    <p className="text-xs text-slate-700">{project.shortDescription}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500">
                Achievements &amp; Certifications
              </h5>
              <div className="mt-2 space-y-1.5">
                {CERTIFICATIONS.filter((c) => !c.isPlaceholder).map((cert) => (
                  <p key={cert.id} className="text-sm text-slate-800">
                    {cert.title}
                  </p>
                ))}
              </div>
            </div>

            <p className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500">
              Placeholder resume generated from portfolio details. Replace with your final uploaded PDF resume when ready.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
