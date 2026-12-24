import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Code2, Palette, BookOpen, Terminal } from 'lucide-react';
import { FaJava } from 'react-icons/fa';
import { SiReact, SiTypescript, SiNodedotjs, SiFigma } from 'react-icons/si';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { SectionHeading } from './ui/SectionHeading';

const HIGHLIGHT_ICONS = {
  development: Code2,
  uiux: Palette,
  learning: BookOpen,
};

const FLOATING_TECH_SYMBOLS = [
  {
    label: 'React',
    icon: SiReact,
    color: '#61DAFB',
    lightColor: '#0284C7',
    pos: 'top-4 left-4 sm:top-6 sm:left-6',
    delay: 0,
  },
  {
    label: 'TypeScript',
    icon: SiTypescript,
    color: '#3178C6',
    lightColor: '#2563EB',
    pos: 'top-4 right-4 sm:top-6 sm:right-6',
    delay: 0.6,
  },
  {
    label: 'Java',
    icon: FaJava,
    color: '#F89820',
    lightColor: '#D97706',
    pos: 'bottom-16 left-4 sm:bottom-20 sm:left-6',
    delay: 1.1,
  },
  {
    label: 'Node.js',
    icon: SiNodedotjs,
    color: '#5FA04E',
    lightColor: '#16A34A',
    pos: 'bottom-16 right-4 sm:bottom-20 sm:right-6',
    delay: 0.4,
  },
  {
    label: 'Figma',
    icon: SiFigma,
    color: '#F24E1E',
    lightColor: '#EA580C',
    pos: 'top-1/2 -translate-y-1/2 right-3 sm:right-4 hidden sm:flex',
    delay: 0.9,
  },
];

export function About() {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 160, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(smoothTiltY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothTiltX, [-0.5, 0.5], [-6, 6]);

  const spotX = useMotionValue(180);
  const spotY = useMotionValue(180);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${spotX}px ${spotY}px, rgba(139, 92, 246, 0.2), rgba(56, 189, 248, 0.08) 45%, transparent 75%)`;

  const handleIdentityPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    tiltX.set(relX / rect.width - 0.5);
    tiltY.set(relY / rect.height - 0.5);
    spotX.set(relX);
    spotY.set(relY);
  };

  const handleIdentityPointerLeave = () => {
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
          {/* Left Visual Column — Premium HK Developer Identity */}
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
              onPointerMove={handleIdentityPointerMove}
              onPointerLeave={handleIdentityPointerLeave}
              className="group relative mx-auto max-w-md will-change-transform"
            >
              {/* Soft Purple & Violet Ambient Glow */}
              <div className="pointer-events-none absolute -inset-5 rounded-[2.25rem] bg-gradient-to-tr from-violet-600/30 via-purple-500/20 to-sky-500/20 light:from-violet-400/25 light:via-purple-300/20 light:to-sky-300/20 blur-2xl" />

              {/* Main Glassmorphic Developer Identity Chassis */}
              <div className="relative rounded-[1.9rem] p-[1.5px] bg-gradient-to-br from-violet-400/60 via-purple-500/30 to-sky-400/50 shadow-[0_28px_70px_-15px_rgba(2,6,23,0.9),0_0_45px_rgba(139,92,246,0.22)] light:shadow-[0_24px_55px_-16px_rgba(15,23,42,0.14),0_0_32px_rgba(124,58,237,0.12)]">
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.82rem] bg-[#070B1E]/95 light:bg-white/95 backdrop-blur-xl flex flex-col justify-between">
                  {/* Mouse-following lighting layer */}
                  {!shouldReduceMotion && (
                    <motion.div
                      aria-hidden="true"
                      style={{ background: spotlight }}
                      className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  )}

                  {/* Subtle Futuristic Code Editor Background Layer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-between p-4 opacity-30 light:opacity-45 select-none"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 light:border-slate-200 pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="font-mono text-[10px] text-violet-300/80 light:text-violet-700/75 flex items-center gap-1">
                        <Terminal className="h-3 w-3" />
                        himakash.identity.ts
                      </span>
                      <span className="w-8" />
                    </div>

                    <pre className="my-auto font-mono text-[10.5px] sm:text-[11px] leading-[1.75] text-slate-400 light:text-slate-500 overflow-hidden">
                      <span className="text-slate-600 light:text-slate-400">01  </span>
                      <span className="text-violet-400 light:text-violet-600">const</span>{' '}
                      <span className="text-sky-300 light:text-sky-700">engineer</span> = {'{'}
                      {'\n'}
                      <span className="text-slate-600 light:text-slate-400">02  </span>
                      {'  '}brand:{' '}
                      <span className="text-emerald-300 light:text-emerald-700">&quot;{PROFILE.brandName}&quot;</span>,
                      {'\n'}
                      <span className="text-slate-600 light:text-slate-400">03  </span>
                      {'  '}role:{' '}
                      <span className="text-purple-300 light:text-purple-700">&quot;{PROFILE.primaryRole}&quot;</span>,
                      {'\n'}
                      <span className="text-slate-600 light:text-slate-400">04  </span>
                      {'  '}focus: [
                      <span className="text-amber-300 light:text-amber-700">&quot;Full-Stack&quot;</span>,{' '}
                      <span className="text-amber-300 light:text-amber-700">&quot;UI/UX&quot;</span>],
                      {'\n'}
                      <span className="text-slate-600 light:text-slate-400">05  </span>
                      {'  '}craft:{' '}
                      <span className="text-sky-300 light:text-sky-700">&quot;{PROFILE.footerTagline}&quot;</span>
                      {'\n'}
                      <span className="text-slate-600 light:text-slate-400">06  </span>
                      {'}'};
                    </pre>

                    <div className="h-6" />
                  </div>

                  {/* Subtle Radial Vignette behind Center Monogram */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_48%,rgba(11,16,38,0.88)_0%,rgba(7,11,30,0.55)_52%,transparent_85%)] light:bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0.92)_0%,rgba(248,250,252,0.58)_54%,transparent_88%)]"
                  />

                  {/* Floating Technology Symbols Around Central Monogram */}
                  {FLOATING_TECH_SYMBOLS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.label}
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : { y: [-4, 4, -4], rotate: [-2, 2, -2] }
                        }
                        transition={{
                          duration: 4.4,
                          delay: item.delay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        title={item.label}
                        className={`absolute z-20 ${item.pos} flex items-center gap-1.5 rounded-xl border border-violet-500/30 light:border-violet-200 bg-[#0B1026]/85 light:bg-white/95 px-2.5 py-2 backdrop-blur-md shadow-[0_8px_20px_rgba(2,6,23,0.65)] light:shadow-[0_6px_16px_rgba(15,23,42,0.08)]`}
                      >
                        <Icon
                          className="h-4 w-4 sm:h-4.5 sm:w-4.5"
                          style={{ color: isLight ? item.lightColor : item.color }}
                        />
                        <span className="font-mono text-[10px] font-medium text-slate-200 light:text-slate-700">
                          {item.label}
                        </span>
                      </motion.div>
                    );
                  })}

                  {/* Central Animated "HK" Monogram Emblem */}
                  <div className="relative z-20 my-auto flex flex-col items-center justify-center px-6 text-center">
                    {/* Rotating Orbital Ring */}
                    <div className="relative flex items-center justify-center">
                      <motion.div
                        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                        aria-hidden="true"
                        className="absolute h-40 w-40 sm:h-44 sm:w-44 rounded-full border border-dashed border-violet-400/35 light:border-violet-400/45"
                      />
                      <motion.div
                        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                        aria-hidden="true"
                        className="absolute h-48 w-48 sm:h-52 sm:w-52 rounded-full border border-sky-400/20 light:border-sky-500/25"
                      />

                      {/* Glowing HK Emblem Badge */}
                      <motion.div
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-[2rem] border border-violet-400/45 light:border-violet-300 bg-gradient-to-br from-[#141D45] via-[#0B1026] to-[#080B1C] light:from-white light:via-violet-50/80 light:to-indigo-50/90 shadow-[0_0_45px_rgba(139,92,246,0.45),inset_0_1px_1px_rgba(255,255,255,0.2)] light:shadow-[0_18px_40px_rgba(124,58,237,0.22),inset_0_1px_1px_rgba(255,255,255,1)]"
                      >
                        <div
                          aria-hidden="true"
                          className="absolute -inset-2 rounded-[2.25rem] bg-gradient-to-tr from-violet-600/30 to-sky-400/25 blur-xl"
                        />

                        {/* Custom Geometric HK Monogram SVG */}
                        <svg
                          viewBox="0 0 88 56"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="relative z-10 h-14 w-20 sm:h-16 sm:w-24"
                          aria-label="HK Monogram for HimaKash"
                        >
                          <defs>
                            <linearGradient id="hkAboutGrad" x1="8" y1="8" x2="80" y2="48" gradientUnits="userSpaceOnUse">
                              <stop offset="0%" stopColor={isLight ? '#6D28D9' : '#E9D5FF'} />
                              <stop offset="50%" stopColor={isLight ? '#7C3AED' : '#A855F7'} />
                              <stop offset="100%" stopColor={isLight ? '#0284C7' : '#38BDF8'} />
                            </linearGradient>
                          </defs>
                          {/* H */}
                          <motion.path
                            d="M12 10V46M36 10V46M12 28H36"
                            stroke="url(#hkAboutGrad)"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.85, ease: 'easeInOut' }}
                          />
                          {/* K */}
                          <motion.path
                            d="M52 10V46M76 10L53 28L77 46"
                            stroke="url(#hkAboutGrad)"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.15, ease: 'easeInOut' }}
                          />
                          <circle cx="77" cy="10" r="3" fill={isLight ? '#7C3AED' : '#38BDF8'} />
                        </svg>
                      </motion.div>
                    </div>

                    {/* Identity Title & Brand Pill */}
                    <div className="mt-8 space-y-1.5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white light:text-slate-900">
                        {PROFILE.primaryRole}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-[0.26em] text-violet-300 light:text-violet-700">
                        {PROFILE.brandName} &bull; {PROFILE.fullName}
                      </p>
                    </div>
                  </div>

                  {/* Subtle Bottom Status Footer inside Identity Card */}
                  <div className="relative z-20 mx-4 mb-4 flex items-center justify-between rounded-xl border border-white/10 light:border-slate-200 bg-[#050816]/80 light:bg-slate-50/90 px-4 py-2.5 backdrop-blur-md">
                    <span className="font-mono text-[11px] text-slate-300 light:text-slate-700">
                      &lt;/&gt; Clean Engineering
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300 light:text-violet-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400 light:bg-violet-600" />
                      UI/UX Craft
                    </span>
                  </div>
                </div>
              </div>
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
