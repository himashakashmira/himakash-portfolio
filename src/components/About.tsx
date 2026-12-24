import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Code2, Palette, BookOpen, Sparkles } from 'lucide-react';
import aboutImage from '../assets/himasha-kashmira-developer-about.jpg';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const HIGHLIGHT_ICONS = {
  development: Code2,
  uiux: Palette,
  learning: BookOpen,
};

export function About() {
  const shouldReduceMotion = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 160, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(smoothTiltY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothTiltX, [-0.5, 0.5], [-6, 6]);

  const handlePhotoPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePhotoPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section id="about" className="relative z-10 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Personal Introduction"
          title="About"
          highlight="Me"
          align="left"
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Column — Exact Uploaded About Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -32, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [-5, 5, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformPerspective: 1000 }
              }
              onPointerMove={handlePhotoPointerMove}
              onPointerLeave={handlePhotoPointerLeave}
              className="relative mx-auto max-w-md will-change-transform"
            >
              {/* Soft Purple & Electric Blue Ambient Lighting */}
              <div className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-violet-600/30 via-purple-500/20 to-sky-500/20 blur-2xl" />

              {/* Premium Glass Frame with Depth & Shadows */}
              <div className="relative rounded-[1.85rem] p-[1.5px] bg-gradient-to-br from-violet-400/50 via-purple-500/25 to-sky-400/40 shadow-[0_28px_70px_-15px_rgba(2,6,23,0.9),0_0_40px_rgba(139,92,246,0.22)] light:shadow-[0_24px_55px_-16px_rgba(15,23,42,0.16),0_0_30px_rgba(124,58,237,0.14)]">
                <div className="relative overflow-hidden rounded-[1.78rem] bg-[#0B1026] light:bg-white p-3">
                  <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-[#050816] light:bg-slate-100">
                    <img
                      src={aboutImage}
                      alt="Himasha Kashmira — Software Engineer and UI/UX Designer portrait"
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816]/85 via-[#050816]/10 light:from-slate-900/70 light:via-transparent to-transparent" />

                    {/* Floating Info Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 light:border-white/60 bg-[#050816]/85 light:bg-white/90 px-4 py-3 backdrop-blur-md">
                      <div className="flex items-center gap-2 text-xs font-mono text-violet-300 light:text-violet-700 mb-0.5">
                        <Sparkles className="h-3.5 w-3.5 text-sky-400 light:text-violet-600" />
                        <span>{PROFILE.brandName}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-white light:text-slate-900 truncate">
                        {PROFILE.fullName} &mdash; {PROFILE.primaryRole}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Code Accent Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.28, duration: 0.5 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.03 }}
                className="hidden sm:block absolute -bottom-5 -right-5 glass-panel rounded-2xl border border-violet-500/40 light:border-violet-200 px-4 py-3 shadow-[0_18px_40px_rgba(2,6,23,0.9)] light:shadow-[0_14px_30px_rgba(15,23,42,0.12)]"
              >
                <pre className="font-mono text-[11px] leading-relaxed text-slate-300 light:text-slate-700">
                  <span className="text-violet-400 light:text-violet-700">const</span>{' '}
                  <span className="text-sky-300 light:text-sky-700">craft</span> ={' '}
                  <span className="text-purple-200 light:text-purple-700">&quot;{PROFILE.footerTagline}&quot;</span>;
                </pre>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Narrative & Numbered Floating Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 border border-violet-500/20 light:border-slate-200/90">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === 0
                      ? 'text-base sm:text-lg font-semibold text-white light:text-slate-900'
                      : 'text-sm sm:text-base text-slate-300 light:text-slate-600'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Three Numbered Highlight Cards with Depth Hover */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              {ABOUT_CONTENT.highlights.map((item, index) => {
                const Icon =
                  HIGHLIGHT_ICONS[item.id as keyof typeof HIGHLIGHT_ICONS] ?? Code2;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    whileHover={
                      shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }
                    }
                    className="group relative overflow-hidden rounded-2xl p-[1px]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/45 via-purple-500/20 to-sky-400/40 opacity-35 group-hover:opacity-95 transition-opacity duration-300"
                    />
                    <div className="relative h-full rounded-[calc(1rem-1px)] bg-[#0B1026]/90 light:bg-white/95 p-5 backdrop-blur-xl shadow-[0_16px_38px_-12px_rgba(2,6,23,0.85)] light:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.12)]">
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 light:bg-violet-50 border border-violet-500/35 light:border-violet-200 text-violet-300 light:text-violet-700 group-hover:scale-110 group-hover:border-sky-400/50 light:group-hover:border-violet-400 group-hover:text-sky-300 light:group-hover:text-violet-900 transition-all duration-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-bold text-violet-400/80 light:text-violet-600 group-hover:text-sky-300 light:group-hover:text-violet-800 transition-colors">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="font-display text-base font-semibold text-white light:text-slate-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-400 light:text-slate-600 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
