import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { FOCUS_PILLARS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
  onDownloadResume: () => void;
}

export function HeroSection({ onOpenResume, onDownloadResume }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="relative pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium tracking-wide text-purple-300">
              {PROFILE.kicker}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,4.6vw,4.1rem)] font-bold leading-[1.08] tracking-tight text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-medium text-slate-200">
              {PROFILE.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              {PROFILE.introduction}
            </p>

            {/* Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-950/40 hover:from-purple-500 hover:to-indigo-500 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Resume
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0D142B] px-5 py-3 text-sm font-medium text-slate-100 hover:border-purple-400/60 hover:bg-[#131C3A] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 text-purple-300" />
                Download Resume
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-purple-300 hover:text-purple-200 transition-colors whitespace-nowrap shrink-0"
              >
                Explore Projects
              </a>
            </div>

            {/* Direct Social Links */}
            <div className="mt-8 flex items-center gap-3 pt-6 border-t border-slate-800/80">
              <span className="text-xs font-medium text-slate-400 mr-1">Connect</span>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                aria-label="Email Kothakota Siva Priya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1126] text-slate-300 hover:border-purple-500/60 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1126] text-slate-300 hover:border-purple-500/60 hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1126] text-slate-300 hover:border-purple-500/60 hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Matching-Height Architectural Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] sm:min-h-[340px] overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0E1633] via-[#131338] to-[#080C1E]">
              {!imageFailed ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center">
                  <div>
                    <p className="font-display text-xl font-semibold text-white">{PROFILE.name}</p>
                    <p className="mt-2 text-sm text-purple-300">Artificial Intelligence &amp; Machine Learning</p>
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060918]/90 via-[#060918]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-medium tracking-wide text-slate-300">
                  Artificial Intelligence · Machine Learning · Web Development
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Focus Strip Below Split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80 rounded-2xl border border-slate-800/90 bg-[#0B1126]/80">
          {FOCUS_PILLARS.map((pillar) => (
            <div key={pillar.label} className="px-6 py-5">
              <p className="text-xs font-medium text-slate-400">{pillar.label}</p>
              <p className="mt-1 font-display text-base font-semibold text-white">
                {pillar.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
