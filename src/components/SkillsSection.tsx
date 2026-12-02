import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { SKILLS, type SkillItem } from '../data/portfolioData';

type SkillFilter = 'All' | SkillItem['category'];

const FILTER_OPTIONS: SkillFilter[] = ['All', 'Languages', 'Web', 'Databases & Tools'];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillFilter>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') {
      return SKILLS;
    }
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-purple-300">Technical Skills</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Core Languages, Web &amp; Data Stack
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0B1126] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(option)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.03,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-2xl border border-slate-800/90 bg-[#0B1126]/85 p-5 hover:border-purple-500/50 hover:bg-[#101836] transition-colors duration-200"
            >
              <p className="text-xs font-medium text-purple-300">{skill.category}</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-purple-200 transition-colors">
                {skill.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {skill.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
