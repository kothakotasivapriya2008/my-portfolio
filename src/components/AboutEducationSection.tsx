import { BookOpen, Code2, Cpu, GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

const INTEREST_AREAS = [
  {
    title: 'Artificial Intelligence & ML',
    description: 'Exploring intelligent systems, predictive modeling, and practical AI applications.',
    icon: Cpu,
  },
  {
    title: 'Web Development',
    description: 'Building responsive interfaces and structured web applications with modern stacks.',
    icon: Code2,
  },
  {
    title: 'Problem Solving',
    description: 'Applying strong programming foundations in C, Python, and SQL to real-world tasks.',
    icon: BookOpen,
  },
];

export function AboutEducationSection() {
  return (
    <>
      {/* About Me Section */}
      <section id="about" className="py-16 sm:py-20 border-t border-slate-800/70">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-sm font-medium text-purple-300">About Me</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Focused on AI, Machine Learning, and practical software engineering.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                {PROFILE.about}
              </p>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {INTEREST_AREAS.map((area, idx) => {
                const Icon = area.icon;
                return (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-2xl border border-slate-800/90 bg-[#0B1126]/85 p-6 hover:border-purple-500/40 transition-colors duration-200"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {area.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 sm:py-20 border-t border-slate-800/70">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-purple-300">Education</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Academic Foundation
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B1126]/85 p-6 hover:border-purple-500/40 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-medium text-purple-300 tabular-nums">
                      {edu.index}.
                    </span>
                    <GraduationCap className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </div>

                  <p className="mt-4 text-xs font-medium text-slate-400">
                    {edu.level}
                  </p>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">
                    {edu.degree}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <p className="text-sm font-medium text-slate-200">{edu.institution}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                    {edu.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
