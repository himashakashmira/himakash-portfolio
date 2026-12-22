import { motion } from 'framer-motion';
import { GraduationCap, BookMarked, Award } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

export function Education() {
  return (
    <section id="education" className="relative z-10 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="My"
          highlight="Education"
          description="Academic milestones and ongoing software engineering studies."
        />

        {/* Vertical Timeline */}
        <div className="relative pl-8 sm:pl-12">
          {/* Animated Vertical Glowing Spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute left-3.5 sm:left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-violet-400 via-purple-500/60 to-indigo-500/20 shadow-[0_0_12px_rgba(139,92,246,0.55)]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((item, idx) => {
              const Icon =
                idx === 0 ? GraduationCap : idx === 1 ? BookMarked : Award;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.12 }}
                  className="relative"
                >
                  {/* Glowing Timeline Node */}
                  <div
                    className={`absolute -left-8 sm:-left-12 top-6 flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center rounded-full border ${
                      item.isCurrent
                        ? 'border-violet-400 light:border-violet-500 bg-[#0B1026] light:bg-white text-violet-300 light:text-violet-700 shadow-[0_0_20px_rgba(168,85,247,0.7)] light:shadow-[0_0_18px_rgba(124,58,237,0.3)]'
                        : 'border-violet-500/40 light:border-violet-300 bg-[#0B1026] light:bg-white text-violet-300/80 light:text-violet-600 shadow-[0_0_14px_rgba(139,92,246,0.3)] light:shadow-sm'
                    }`}
                  >
                    {item.isCurrent && (
                      <span className="absolute inset-0 rounded-full animate-ping bg-violet-500/25" />
                    )}
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 relative z-10" />
                  </div>

                  {/* Education Card */}
                  <div className="glass-panel glass-panel-hover rounded-2xl sm:rounded-3xl p-5 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white light:text-slate-900">
                          {item.degree}
                        </h3>
                        {item.institution && (
                          <p className="mt-1.5 text-sm sm:text-base font-medium text-violet-300 light:text-violet-700">
                            {item.institution}
                          </p>
                        )}
                        {item.detail && (
                          <p className="mt-1.5 text-sm sm:text-base text-slate-300 light:text-slate-600">
                            {item.detail}
                          </p>
                        )}
                      </div>

                      {item.status && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 light:border-violet-300 bg-violet-500/15 light:bg-violet-50 px-3.5 py-1 text-xs font-semibold text-violet-200 light:text-violet-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 light:bg-emerald-500" />
                          Status: {item.status}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
