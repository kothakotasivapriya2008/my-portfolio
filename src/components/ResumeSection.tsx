import { Download, Eye, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface ResumeSectionProps {
  onOpenResume: () => void;
  onDownloadResume: () => void;
}

export function ResumeSection({ onOpenResume, onDownloadResume }: ResumeSectionProps) {
  return (
    <section id="resume" className="py-16 sm:py-20 border-t border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-[#0E1533] via-[#16153C] to-[#0E1533] p-8 sm:p-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-purple-300">
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </div>

            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              Curriculum Vitae &amp; Academic Profile
            </h2>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              {PROFILE.resume.statusNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-950/40 hover:from-purple-500 hover:to-indigo-500 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="h-4 w-4" />
              View Resume
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-700 bg-[#090F24] px-6 py-3 text-sm font-semibold text-white hover:border-purple-400 hover:bg-[#101836] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4 text-purple-300" />
              Download Resume
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
