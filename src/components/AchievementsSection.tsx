import { Award, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../data/portfolioData';

export function AchievementsSection() {
  const featured = CERTIFICATIONS.filter((item) => !item.isPlaceholder);
  const additionalSlots = CERTIFICATIONS.filter((item) => item.isPlaceholder);

  return (
    <section id="achievements" className="py-16 sm:py-20 border-t border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-purple-300">
            Achievements &amp; Certifications
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Hackathons &amp; Credentials
          </h2>
        </div>

        {/* Highlighted Achievement */}
        <div className="mt-10 grid grid-cols-1 gap-6">
          {featured.map((cert) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl border border-purple-500/35 bg-gradient-to-br from-[#0F1532] to-[#0B1126] p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-purple-300">{cert.issuer}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                    {cert.context}
                  </p>
                </div>
              </div>

              <p className="text-xs font-medium text-slate-400 whitespace-nowrap shrink-0">
                Verified Participation
              </p>
            </motion.article>
          ))}
        </div>

        {/* Additional Certifications Section */}
        <div className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-white">
              Additional Certifications
            </h3>
            <p className="text-xs text-slate-400">
              Ready to display future course and hackathon credentials
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
            {additionalSlots.map((slot) => (
              <div
                key={slot.id}
                className="flex items-start gap-4 rounded-2xl border border-dashed border-slate-700/90 bg-[#090E20]/70 p-6"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/80 text-slate-400">
                  <PlusCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">{slot.issuer}</p>
                  <h4 className="mt-1 font-display text-base font-semibold text-slate-200">
                    {slot.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {slot.context}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
