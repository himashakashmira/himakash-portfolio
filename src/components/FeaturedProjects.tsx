import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import rentlankaReal from '../assets/rentlanka-real.jpg';
import aurumReal from '../assets/aurum-real.jpg';
import rasaDealScreen1 from '../assets/rasadeal-screen-1.jpg';
import { PROJECTS } from '../data/portfolio';

interface FeaturedProjectsProps {
  onNavigate: (sectionId: string) => void;
}

interface FeaturedCardVisual {
  subtitle: string;
  image: string;
  imagePos: string;
  borderGradient: string;
  glowClass: string;
  tagColor: string;
}

const FEATURED_VISUALS: Record<string, FeaturedCardVisual> = {
  rentlanka: {
    subtitle: 'Full-Stack',
    image: rentlankaReal,
    imagePos: 'object-cover object-top',
    borderGradient: 'from-emerald-400/45 via-violet-500/40 to-cyan-400/45',
    glowClass: 'hover:shadow-[0_18px_38px_-14px_rgba(16,185,129,0.35)] light:hover:shadow-[0_16px_32px_-12px_rgba(16,185,129,0.22)]',
    tagColor: 'text-emerald-300 light:text-emerald-700',
  },
  'aurum-jewels': {
    subtitle: 'Web Application',
    image: aurumReal,
    imagePos: 'object-cover object-top',
    borderGradient: 'from-amber-300/50 via-violet-500/35 to-cyan-400/35',
    glowClass: 'hover:shadow-[0_18px_38px_-14px_rgba(229,193,108,0.35)] light:hover:shadow-[0_16px_32px_-12px_rgba(180,128,28,0.22)]',
    tagColor: 'text-amber-200 light:text-amber-700',
  },
  rasadeal: {
    subtitle: 'Mobile App',
    image: rasaDealScreen1,
    imagePos: 'object-cover object-[center_22%]',
    borderGradient: 'from-purple-500/50 via-pink-500/40 to-cyan-400/45',
    glowClass: 'hover:shadow-[0_18px_38px_-14px_rgba(139,92,246,0.42)] light:hover:shadow-[0_16px_32px_-12px_rgba(124,58,237,0.24)]',
    tagColor: 'text-violet-300 light:text-violet-700',
  },
};

export function FeaturedProjects({ onNavigate }: FeaturedProjectsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="relative z-10 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Editorial Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-7 sm:mb-8"
        >
          <div className="flex items-center justify-center gap-2.5 sm:gap-4 mb-2">
            <span className="h-[1px] w-6 sm:w-16 bg-gradient-to-r from-transparent to-violet-400/80 light:to-violet-500/70" />
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(168,85,247,0.9)]" />
            <p className="font-mono text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] sm:tracking-[0.26em] text-violet-300/95 light:text-violet-700 whitespace-nowrap">
              A FEW THINGS I&apos;VE BUILT
            </p>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
            <span className="h-[1px] w-6 sm:w-16 bg-gradient-to-l from-transparent to-cyan-400/80 light:to-sky-500/70" />
          </div>

          <h2
            id="selected-work-heading"
            className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.08em]"
          >
            <span className="text-white light:text-slate-900">SELECTED </span>
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-300 light:from-violet-700 light:via-purple-600 light:to-sky-600 bg-clip-text text-transparent">
              WORK
            </span>
          </h2>
        </motion.div>

        {/* Exactly 3 Compact Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {PROJECTS.slice(0, 3).map((project, idx) => {
            const visual = FEATURED_VISUALS[project.id] ?? FEATURED_VISUALS.rentlanka;

            return (
              <motion.a
                key={project.id}
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className={`group relative block overflow-hidden rounded-2xl p-[1px] transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${visual.glowClass}`}
              >
                {/* Gradient Rim */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-br ${visual.borderGradient} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Glass Card Body: Compact horizontal card on mobile, compact showcase tile on sm+ */}
                <div className="relative flex items-center gap-3 p-2.5 sm:block sm:p-0 overflow-hidden rounded-[15px] bg-[#0B1026]/88 light:bg-white/95 backdrop-blur-xl">
                  {/* Compact Screenshot Frame */}
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl sm:rounded-none sm:h-32 md:h-36 lg:h-40 sm:w-full bg-[#050816] light:bg-slate-100">
                    <img
                      src={visual.image}
                      alt={`${project.shortTitle} — ${visual.subtitle}`}
                      loading="lazy"
                      className={`h-full w-full ${visual.imagePos} transition-transform duration-500 ease-out group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1026]/80 via-transparent to-transparent light:from-slate-900/20 light:via-transparent"
                    />
                  </div>

                  {/* Compact Card Info */}
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2 pr-1 sm:px-4 sm:py-3 sm:border-t sm:border-white/[0.06] sm:light:border-slate-200/80">
                    <div className="min-w-0">
                      <p
                        className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] ${visual.tagColor}`}
                      >
                        {visual.subtitle}
                      </p>
                      <h3 className="truncate font-display text-sm sm:text-base font-bold text-white light:text-slate-900 group-hover:text-violet-200 light:group-hover:text-violet-700 transition-colors">
                        {project.shortTitle}
                      </h3>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 text-slate-300 light:text-slate-600 group-hover:border-cyan-400/60 light:group-hover:border-violet-400 group-hover:text-cyan-300 light:group-hover:text-violet-700 transition-colors">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
