import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Code2, Palette, BookOpen } from 'lucide-react';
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

const ORBIT_BADGES = [
  {
    label: 'React',
    icon: SiReact,
    color: '#38BDF8',
    lightColor: '#0284C7',
    pos: '-top-5 left-4 sm:-top-6 sm:left-5',
    tilt: '-rotate-6',
    delay: 0,
  },
  {
    label: 'TypeScript',
    icon: SiTypescript,
    color: '#60A5FA',
    lightColor: '#2563EB',
    pos: '-top-5 right-4 sm:-top-6 sm:right-5',
    tilt: 'rotate-6',
    delay: 0.5,
  },
  {
    label: 'Java',
    icon: FaJava,
    color: '#FB923C',
    lightColor: '#EA580C',
    pos: 'top-[36%] -left-2 sm:-left-5',
    tilt: '-rotate-3',
    delay: 1.0,
  },
  {
    label: 'Node.js',
    icon: SiNodedotjs,
    color: '#4ADE80',
    lightColor: '#16A34A',
    pos: 'top-[40%] -right-2 sm:-right-5',
    tilt: 'rotate-3',
    delay: 0.3,
  },
  {
    label: 'Figma',
    icon: SiFigma,
    color: '#F472B6',
    lightColor: '#DB2777',
    pos: 'bottom-4 left-3 sm:bottom-5 sm:-left-3',
    tilt: '-rotate-3',
    delay: 0.8,
  },
];

export function About() {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 160, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(smoothTiltY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(smoothTiltX, [-0.5, 0.5], [-5.5, 5.5]);

  const spotX = useMotionValue(200);
  const spotY = useMotionValue(160);
  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${spotX}px ${spotY}px, rgba(168, 85, 247, 0.22), rgba(56, 189, 248, 0.1) 45%, transparent 75%)`;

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
          {/* Left Visual Column — Compact 3D HK Monogram Identity Card */}
          <motion.div
            initial={{ opacity: 0, x: -32, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformPerspective: 1000 }
              }
              onPointerMove={handleIdentityPointerMove}
              onPointerLeave={handleIdentityPointerLeave}
              className="group relative mx-auto max-w-[460px] px-3 sm:px-5 pt-6 pb-8 will-change-transform"
            >
              {/* Ambient Purple & Cyan Backlight */}
              <div className="pointer-events-none absolute inset-x-4 top-6 bottom-8 rounded-3xl bg-gradient-to-tr from-violet-600/30 via-purple-500/20 to-cyan-400/25 light:from-violet-400/25 light:via-purple-300/20 light:to-sky-300/25 blur-2xl" />

              {/* Main Compact Dark Glassmorphism Panel with Neon Purple-Blue Border */}
              <div className="relative rounded-[1.6rem] p-[1.5px] bg-gradient-to-br from-violet-400/75 via-purple-500/45 to-cyan-400/75 shadow-[0_24px_65px_-14px_rgba(2,6,23,0.92),0_0_40px_rgba(139,92,246,0.28)] light:shadow-[0_22px_50px_-14px_rgba(15,23,42,0.16),0_0_28px_rgba(124,58,237,0.15)]">
                <div className="relative min-h-[295px] sm:min-h-[325px] overflow-hidden rounded-[calc(1.6rem-1.5px)] bg-gradient-to-b from-[#0C1232]/95 via-[#070B1E]/95 to-[#0B0F26]/95 light:from-white/95 light:via-slate-50/95 light:to-violet-50/90 backdrop-blur-2xl flex flex-col items-center justify-center px-6 py-7">
                  {/* Mouse-following lighting */}
                  {!shouldReduceMotion && (
                    <motion.div
                      aria-hidden="true"
                      style={{ background: spotlight }}
                      className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  )}

                  {/* Subtle Code Editor Background Layer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 overflow-hidden p-5 opacity-[0.16] light:opacity-[0.28] select-none"
                  >
                    <pre className="font-mono text-[10px] leading-[1.7] text-slate-300 light:text-slate-500">
                      <span className="text-violet-400 light:text-violet-600">export const</span>{' '}
                      <span className="text-cyan-300 light:text-sky-700">HimaKash</span> = {'{\n'}
                      {'  '}name: <span className="text-emerald-300 light:text-emerald-700">&quot;{PROFILE.fullName}&quot;</span>,{'\n'}
                      {'  '}role: <span className="text-purple-300 light:text-purple-700">&quot;{PROFILE.primaryRole}&quot;</span>,{'\n'}
                      {'  '}stack: [<span className="text-sky-300 light:text-sky-700">&quot;React&quot;</span>, <span className="text-sky-300 light:text-sky-700">&quot;TS&quot;</span>, <span className="text-sky-300 light:text-sky-700">&quot;Java&quot;</span>, <span className="text-sky-300 light:text-sky-700">&quot;Node&quot;</span>],{'\n'}
                      {'  '}design: <span className="text-pink-300 light:text-pink-700">&quot;Figma &amp; UI/UX&quot;</span>,{'\n'}
                      {'  '}mission: <span className="text-amber-300 light:text-amber-700">&quot;{PROFILE.footerTagline}&quot;</span>{'\n'}
                      {'};'}
                    </pre>
                  </div>

                  {/* Subtle Bottom Panel Horizon Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-violet-400 to-cyan-400 opacity-85 shadow-[0_0_16px_rgba(56,189,248,0.85)]"
                  />

                  {/* Centerpiece: Circular Orbital Rings + Large Glowing 3D HK Monogram */}
                  <div className="relative z-20 flex items-center justify-center my-2">
                    {/* Circular Aura & Ring */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-40 w-40 sm:h-44 sm:w-44 rounded-full bg-gradient-to-tr from-violet-600/30 via-purple-500/20 to-cyan-400/30 blur-xl"
                    />
                    <motion.div
                      animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                      transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                      aria-hidden="true"
                      className="pointer-events-none absolute h-32 w-32 sm:h-36 sm:w-36 rounded-full border-2 border-violet-400/55 light:border-violet-400/70 shadow-[0_0_28px_rgba(139,92,246,0.45),inset_0_0_22px_rgba(56,189,248,0.28)]"
                    />

                    {/* Tilted Elliptical Orbit Rings (Purple & Cyan) */}
                    <motion.div
                      animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                      transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                      aria-hidden="true"
                      className="pointer-events-none absolute h-40 w-56 sm:h-44 sm:w-64 rounded-full border border-violet-400/50 shadow-[0_0_16px_rgba(168,85,247,0.4)] [transform:rotateX(72deg)_rotateZ(-14deg)]"
                    />
                    <motion.div
                      animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                      transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                      aria-hidden="true"
                      className="pointer-events-none absolute h-40 w-56 sm:h-44 sm:w-64 rounded-full border border-cyan-400/45 shadow-[0_0_16px_rgba(56,189,248,0.35)] [transform:rotateX(72deg)_rotateZ(14deg)]"
                    />

                    {/* Large Glowing 3D HK Monogram SVG */}
                    <motion.div
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="relative z-10 flex items-center justify-center px-4 py-3"
                    >
                      <svg
                        viewBox="0 0 132 76"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-16 w-28 sm:h-20 sm:w-36 drop-shadow-[0_10px_22px_rgba(139,92,246,0.55)]"
                        aria-label="3D HK Monogram for HimaKash"
                      >
                        <defs>
                          <linearGradient id="hk3dFaceH" x1="12" y1="8" x2="62" y2="68" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor={isLight ? '#7C3AED' : '#E9D5FF'} />
                            <stop offset="48%" stopColor={isLight ? '#6D28D9' : '#A855F7'} />
                            <stop offset="100%" stopColor={isLight ? '#4F46E5' : '#6366F1'} />
                          </linearGradient>
                          <linearGradient id="hk3dFaceK" x1="66" y1="8" x2="122" y2="68" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor={isLight ? '#6D28D9' : '#C084FC'} />
                            <stop offset="55%" stopColor={isLight ? '#2563EB' : '#60A5FA'} />
                            <stop offset="100%" stopColor={isLight ? '#0284C7' : '#22D3EE'} />
                          </linearGradient>
                          <linearGradient id="hk3dDepth" x1="12" y1="12" x2="124" y2="72" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor={isLight ? '#4C1D95' : '#3B0764'} />
                            <stop offset="100%" stopColor={isLight ? '#1E3A8A' : '#0E7490'} />
                          </linearGradient>
                        </defs>

                        {/* 3D Extruded Back Depth Layer */}
                        <g transform="translate(3.5, 4)">
                          <path
                            d="M14 10H27V32H47V10H60V66H47V43H27V66H14V10Z"
                            fill="url(#hk3dDepth)"
                            opacity="0.9"
                          />
                          <path
                            d="M70 10H83V34L104 10H120L95 37L121 66H104L83 41V66H70V10Z"
                            fill="url(#hk3dDepth)"
                            opacity="0.9"
                          />
                        </g>

                        {/* Front Beveled 3D Face Layer */}
                        <path
                          d="M14 10H27V32H47V10H60V66H47V43H27V66H14V10Z"
                          fill="url(#hk3dFaceH)"
                          stroke={isLight ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.45)'}
                          strokeWidth="0.9"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M70 10H83V34L104 10H120L95 37L121 66H104L83 41V66H70V10Z"
                          fill="url(#hk3dFaceK)"
                          stroke={isLight ? 'rgba(255,255,255,0.4)' : 'rgba(224,242,254,0.55)'}
                          strokeWidth="0.9"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Title & Subtitle Directly Below Monogram */}
                  <div className="relative z-20 mt-4 text-center">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white light:text-slate-900">
                      Software <span className="text-gradient-accent">Engineer</span>
                    </h3>

                    <div className="mt-2 flex items-center justify-center gap-2.5">
                      <span className="h-[1px] w-6 sm:w-8 bg-gradient-to-r from-transparent to-violet-400/60" />
                      <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-slate-300 light:text-slate-600 whitespace-nowrap">
                        HIMAKASH &bull; HIMASHA KASHMIRA
                      </p>
                      <span className="h-[1px] w-6 sm:w-8 bg-gradient-to-l from-transparent to-cyan-400/60" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Symmetrically Arranged Floating Tech Badges */}
              {ORBIT_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.label}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [-3.5, 3.5, -3.5] }
                    }
                    transition={{
                      duration: 4.2,
                      delay: badge.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.1, y: -3 }}
                    className={`absolute z-30 ${badge.pos} ${badge.tilt} flex w-[58px] sm:w-[66px] flex-col items-center justify-center gap-1 rounded-2xl border border-violet-400/45 light:border-violet-200 bg-[#0D1333]/92 light:bg-white/95 py-2 px-1.5 backdrop-blur-xl shadow-[0_12px_28px_rgba(2,6,23,0.85),0_0_18px_rgba(139,92,246,0.28)] light:shadow-[0_10px_24px_rgba(15,23,42,0.12)] transition-colors hover:border-cyan-400/70`}
                  >
                    <Icon
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      style={{ color: isLight ? badge.lightColor : badge.color }}
                    />
                    <span className="font-sans text-[9.5px] sm:text-[10px] font-semibold tracking-tight text-slate-100 light:text-slate-800">
                      {badge.label}
                    </span>
                  </motion.div>
                );
              })}

              {/* Futuristic Circular Pedestal Base Rings Beneath Panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative mx-auto -mt-1 flex flex-col items-center"
              >
                <div className="h-3 w-[68%] rounded-[100%] border border-violet-400/45 bg-gradient-to-r from-violet-500/20 via-cyan-400/25 to-violet-500/20 shadow-[0_0_24px_rgba(139,92,246,0.45)] light:opacity-70" />
                <div className="-mt-1.5 h-3.5 w-[82%] rounded-[100%] border border-cyan-400/35 bg-gradient-to-r from-transparent via-violet-500/15 to-transparent shadow-[0_0_28px_rgba(56,189,248,0.3)] light:opacity-60" />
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
