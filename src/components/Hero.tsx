import { useId } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Send, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram, FaJava } from 'react-icons/fa';
import { SiReact, SiJavascript, SiNodedotjs, SiMongodb } from 'react-icons/si';
import profileCutout from '../assets/himasha-profile-Photoroom.png';
import rentlankaReal from '../assets/rentlanka-real.jpg';
import aurumReal from '../assets/aurum-real.jpg';
import rasaDealScreen1 from '../assets/rasadeal-screen-1.jpg';
import { PROFILE, PROJECTS, SOCIAL_LINKS, SocialLink } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { MagneticWrapper } from './ui/MagneticWrapper';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenCv: () => void;
  onSocialClick: (social: SocialLink) => void;
}

interface TechBadgeConfig {
  name: string;
  icon: typeof SiReact;
  color: string;
  lightColor: string;
  glowClass: string;
  desktopPos: string;
  entranceDelay: number;
  floatDuration: number;
  floatDelay: number;
  floatOffset: number;
}

const HERO_TECH_BADGES: TechBadgeConfig[] = [
  {
    name: 'React',
    icon: SiReact,
    color: '#61DAFB',
    lightColor: '#0284C7',
    glowClass: 'hover:border-cyan-400/75 hover:shadow-[0_0_26px_rgba(34,211,238,0.42)]',
    desktopPos: 'lg:top-[5%] lg:left-[28%] xl:left-[31%]',
    entranceDelay: 0.56,
    floatDuration: 4.4,
    floatDelay: 0,
    floatOffset: -6,
  },
  {
    name: 'Java',
    icon: FaJava,
    color: '#FB923C',
    lightColor: '#EA580C',
    glowClass: 'hover:border-amber-400/75 hover:shadow-[0_0_26px_rgba(251,146,60,0.38)]',
    desktopPos: 'lg:top-[25%] lg:left-[19%] xl:left-[23%]',
    entranceDelay: 0.64,
    floatDuration: 5.1,
    floatDelay: 0.7,
    floatOffset: 6,
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    color: '#FACC15',
    lightColor: '#CA8A04',
    glowClass: 'hover:border-yellow-400/75 hover:shadow-[0_0_26px_rgba(250,204,21,0.35)]',
    desktopPos: 'lg:top-[6%] lg:right-[28%] xl:right-[31%]',
    entranceDelay: 0.6,
    floatDuration: 4.8,
    floatDelay: 0.35,
    floatOffset: -5,
  },
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    color: '#4ADE80',
    lightColor: '#16A34A',
    glowClass: 'hover:border-emerald-400/75 hover:shadow-[0_0_26px_rgba(74,222,128,0.38)]',
    desktopPos: 'lg:top-[25%] lg:right-[19%] xl:right-[23%]',
    entranceDelay: 0.68,
    floatDuration: 5.4,
    floatDelay: 1.0,
    floatOffset: 5,
  },
  {
    name: 'MongoDB',
    icon: SiMongodb,
    color: '#47A248',
    lightColor: '#15803D',
    glowClass: 'hover:border-green-400/75 hover:shadow-[0_0_26px_rgba(71,162,72,0.4)]',
    desktopPos: 'lg:bottom-[2%] lg:right-[25%] xl:right-[28%]',
    entranceDelay: 0.74,
    floatDuration: 4.7,
    floatDelay: 0.55,
    floatOffset: -6,
  },
];

const HERO_PARTICLES = [
  { left: '14%', top: '22%', size: 5, color: 'bg-violet-400', duration: 4.2, delay: 0 },
  { left: '84%', top: '20%', size: 4, color: 'bg-cyan-400', duration: 4.8, delay: 0.6 },
  { left: '24%', top: '68%', size: 6, color: 'bg-purple-400', duration: 5.3, delay: 1.1 },
  { left: '78%', top: '66%', size: 5, color: 'bg-sky-400', duration: 4.5, delay: 0.4 },
  { left: '39%', top: '12%', size: 3.5, color: 'bg-cyan-300', duration: 3.9, delay: 0.9 },
  { left: '61%', top: '14%', size: 4, color: 'bg-violet-300', duration: 4.4, delay: 0.2 },
  { left: '19%', top: '44%', size: 3, color: 'bg-violet-300', duration: 5.0, delay: 1.4 },
  { left: '89%', top: '47%', size: 3.5, color: 'bg-cyan-300', duration: 4.6, delay: 0.8 },
];

const PREVIEW_ASSETS: Record<string, { image: string; accent: string; badge: string }> = {
  rentlanka: {
    image: rentlankaReal,
    accent: 'from-emerald-400/50 via-violet-500/45 to-cyan-400/45',
    badge: 'text-emerald-300 light:text-emerald-700',
  },
  aurum: {
    image: aurumReal,
    accent: 'from-amber-300/60 via-violet-500/40 to-amber-200/50',
    badge: 'text-amber-200 light:text-amber-700',
  },
  rasadeal: {
    image: rasaDealScreen1,
    accent: 'from-purple-500/55 via-pink-500/45 to-cyan-400/45',
    badge: 'text-violet-300 light:text-violet-700',
  },
};

const NAME_LETTERS = 'HIMASHA'.split('');

export function Hero({ onNavigate, onOpenCv: _onOpenCv, onSocialClick }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();
  const svgUid = useId().replace(/:/g, '');

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 80, damping: 20 });

  // Subtle 3D tilt & ambient parallax on desktop
  const portraitRotateY = useTransform(smoothX, [-1, 1], [-4.5, 4.5]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [3.5, -3.5]);
  const orbitShiftX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const orbitShiftY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleHeroPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const renderSocialIcon = (id: SocialLink['id']) => {
    if (id === 'github') return <FaGithub className="h-4 w-4" />;
    if (id === 'linkedin') return <FaLinkedinIn className="h-4 w-4" />;
    if (id === 'facebook') return <FaFacebookF className="h-4 w-4" />;
    if (id === 'instagram') return <FaInstagram className="h-4 w-4" />;
    return <Mail className="h-4 w-4" />;
  };

  return (
    <section
      id="home"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative z-10 overflow-x-clip pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pt-6 lg:pb-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ============================================================
            CENTERED EDITORIAL HERO STAGE
           ============================================================ */}
        <div className="relative mx-auto flex flex-col items-center justify-end lg:min-h-[545px] xl:min-h-[590px]">
          {/* STEP 1 (0.00s): Ambient Purple/Cyan Radial Glow Behind Portrait */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 bottom-0 z-0 flex items-center justify-center"
          >
            <div className="h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] lg:h-[540px] lg:w-[540px] rounded-full bg-gradient-to-tr from-violet-600/35 via-purple-500/22 to-cyan-400/30 light:from-violet-400/22 light:via-purple-300/18 light:to-sky-300/25 blur-3xl" />
            <div className="absolute bottom-2 h-28 w-[300px] sm:w-[460px] lg:w-[540px] rounded-full bg-gradient-to-r from-violet-600/25 via-indigo-500/25 to-cyan-400/25 light:from-violet-300/25 light:via-purple-200/25 light:to-sky-300/25 blur-2xl" />

            {/* Ambient Hero Floating Particles */}
            {HERO_PARTICLES.map((p, idx) => (
              <motion.span
                key={idx}
                style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [-7, 7, -7], opacity: [0.3, 0.92, 0.3], scale: [0.9, 1.15, 0.9] }
                }
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`absolute rounded-full ${p.color} shadow-[0_0_12px_rgba(168,85,247,0.8)] light:opacity-55`}
              />
            ))}
          </motion.div>

          {/* STEP 4 (0.26s): Multi-Layer Glowing Circular & Elliptical Orbital Rings Behind Portrait */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            style={shouldReduceMotion ? undefined : { x: orbitShiftX, y: orbitShiftY }}
            className="pointer-events-none absolute inset-x-0 top-[4%] sm:top-[2%] bottom-[8%] z-10 flex items-center justify-center"
          >
            {/* Primary glowing neon circular ring behind chest */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="relative flex h-[280px] w-[280px] sm:h-[390px] sm:w-[390px] lg:h-[450px] lg:w-[450px] items-center justify-center"
            >
              <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
                <defs>
                  <linearGradient id={`ringGradA-${svgUid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={isLight ? '#7C3AED' : '#C084FC'} stopOpacity="0.85" />
                    <stop offset="45%" stopColor={isLight ? '#6366F1' : '#8B5CF6'} stopOpacity="0.35" />
                    <stop offset="100%" stopColor={isLight ? '#0284C7' : '#22D3EE'} stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <circle
                  cx="200"
                  cy="200"
                  r="186"
                  fill="none"
                  stroke={`url(#ringGradA-${svgUid})`}
                  strokeWidth="2"
                  className="drop-shadow-[0_0_16px_rgba(168,85,247,0.55)]"
                />
                {/* Flowing highlight arc */}
                <circle
                  cx="200"
                  cy="200"
                  r="186"
                  fill="none"
                  stroke={isLight ? '#7C3AED' : '#E9D5FF'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="110 1060"
                  className="opacity-80 drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                />
              </svg>
            </motion.div>

            {/* Secondary counter-rotating dashed circular ring */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              className="absolute flex h-[330px] w-[330px] sm:h-[465px] sm:w-[465px] lg:h-[535px] lg:w-[535px] items-center justify-center"
            >
              <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible">
                <defs>
                  <linearGradient id={`ringGradB-${svgUid}`} x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={isLight ? '#0284C7' : '#38BDF8'} stopOpacity="0.6" />
                    <stop offset="50%" stopColor={isLight ? '#7C3AED' : '#A855F7'} stopOpacity="0.15" />
                    <stop offset="100%" stopColor={isLight ? '#6D28D9' : '#8B5CF6'} stopOpacity="0.65" />
                  </linearGradient>
                </defs>
                <circle
                  cx="250"
                  cy="250"
                  r="236"
                  fill="none"
                  stroke={`url(#ringGradB-${svgUid})`}
                  strokeWidth="1.5"
                  strokeDasharray="10 12"
                />
              </svg>
            </motion.div>

            {/* Tilted Elliptical Orbital Ring 1 (Purple -> Cyan flowing trail behind lower torso) */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.02, 1], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-2 sm:bottom-2 flex h-[170px] w-[330px] sm:h-[220px] sm:w-[500px] lg:h-[245px] lg:w-[600px] -rotate-[10deg] items-center justify-center"
            >
              <svg viewBox="0 0 600 240" className="h-full w-full overflow-visible">
                <defs>
                  <linearGradient id={`ellipseA-${svgUid}`} x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor={isLight ? '#7C3AED' : '#A855F7'} stopOpacity="0.2" />
                    <stop offset="45%" stopColor={isLight ? '#6D28D9' : '#C084FC'} stopOpacity="0.95" />
                    <stop offset="100%" stopColor={isLight ? '#0284C7' : '#22D3EE'} stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="300"
                  cy="120"
                  rx="282"
                  ry="82"
                  fill="none"
                  stroke={`url(#ellipseA-${svgUid})`}
                  strokeWidth="2.5"
                  className="drop-shadow-[0_0_16px_rgba(139,92,246,0.6)]"
                />
              </svg>
            </motion.div>

            {/* Tilted Elliptical Orbital Ring 2 (Opposite angle subtle cyan trail) */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { scale: [1.015, 0.99, 1.015], opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 6.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-2 sm:bottom-6 flex h-[160px] w-[320px] sm:h-[205px] sm:w-[490px] lg:h-[230px] lg:w-[580px] rotate-[8deg] items-center justify-center"
            >
              <svg viewBox="0 0 600 240" className="h-full w-full overflow-visible">
                <defs>
                  <linearGradient id={`ellipseB-${svgUid}`} x1="100%" y1="50%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor={isLight ? '#0284C7' : '#38BDF8'} stopOpacity="0.75" />
                    <stop offset="55%" stopColor={isLight ? '#7C3AED' : '#8B5CF6'} stopOpacity="0.45" />
                    <stop offset="100%" stopColor={isLight ? '#6D28D9' : '#A855F7'} stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="300"
                  cy="120"
                  rx="274"
                  ry="74"
                  fill="none"
                  stroke={`url(#ellipseB-${svgUid})`}
                  strokeWidth="1.6"
                  strokeDasharray="16 10"
                />
              </svg>
            </motion.div>
          </motion.div>

          {/* STEP 2 (0.10s): Editorial Italic Serif "Hey," ... "there" Behind Portrait */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute top-4 sm:top-6 md:top-10 lg:top-12 inset-x-0 z-10 flex items-center justify-center select-none"
          >
            <div className="flex w-full max-w-6xl items-center justify-center gap-12 sm:gap-28 md:gap-[220px] lg:gap-[260px] xl:gap-[290px]">
              <span className="font-serif italic font-semibold tracking-tight text-[3.1rem] sm:text-[5rem] md:text-[6.1rem] lg:text-[7.5rem] xl:text-[8.6rem] leading-none bg-gradient-to-br from-[#8B5CF6] via-[#A855F7] to-[#6366F1] light:from-violet-600/45 light:via-purple-500/40 light:to-indigo-500/45 bg-clip-text text-transparent opacity-80 light:opacity-90 drop-shadow-[0_0_28px_rgba(139,92,246,0.3)] whitespace-nowrap">
                Hey,
              </span>
              <span className="font-serif italic font-semibold tracking-tight text-[3.1rem] sm:text-[5rem] md:text-[6.1rem] lg:text-[7.5rem] xl:text-[8.6rem] leading-none bg-gradient-to-bl from-[#38BDF8] via-[#818CF8] to-[#A855F7] light:from-sky-600/45 light:via-indigo-500/40 light:to-violet-600/45 bg-clip-text text-transparent opacity-80 light:opacity-90 drop-shadow-[0_0_28px_rgba(56,189,248,0.28)] whitespace-nowrap">
                there
              </span>
            </div>
          </motion.div>

          {/* STEP 3 (0.18s): Centered Full Original Cutout Portrait (Uncropped, object-contain, subtle 3D hover) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={
              shouldReduceMotion
                ? undefined
                : { perspective: 1200, rotateX: portraitRotateX, rotateY: portraitRotateY }
            }
            className="relative z-20 flex w-full justify-center pt-4 sm:pt-4 md:pt-2 lg:pt-0"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-[275px] sm:w-[340px] md:w-[375px] lg:w-[435px] xl:w-[480px] max-w-full"
            >
              <img
                src={profileCutout}
                alt="Himasha Kashmira (HimaKash) — Software Engineer, Full-Stack Developer, and UI/UX Designer"
                loading="eager"
                decoding="async"
                className="block w-full h-auto object-contain select-none portrait-cutout-mask drop-shadow-[0_22px_45px_rgba(5,8,22,0.8)] light:drop-shadow-[0_18px_36px_rgba(15,23,42,0.18)]"
              />
            </motion.div>
          </motion.div>

          {/* STEP 7 (0.56s+): Floating Technology Badges Around Portrait (Desktop Ring Layout) */}
          <div className="pointer-events-none hidden lg:block absolute inset-0 z-30">
            {HERO_TECH_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.name}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.72 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: badge.entranceDelay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={shouldReduceMotion ? undefined : { x: orbitShiftX, y: orbitShiftY }}
                  className={`absolute ${badge.desktopPos}`}
                >
                  <motion.div
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [0, badge.floatOffset, 0] }
                    }
                    transition={{
                      duration: badge.floatDuration,
                      delay: badge.floatDelay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.1, y: -4 }}
                    className={`pointer-events-auto flex w-[76px] lg:w-[82px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-violet-500/35 light:border-violet-200 bg-[#0B1026]/82 light:bg-white/92 px-2.5 py-2.5 backdrop-blur-xl shadow-[0_12px_30px_rgba(2,6,23,0.78)] light:shadow-[0_10px_25px_rgba(15,23,42,0.1)] transition-all duration-300 cursor-default ${badge.glowClass}`}
                  >
                    <Icon
                      className="h-6 w-6 lg:h-7 lg:w-7"
                      style={{ color: isLight ? badge.lightColor : badge.color }}
                    />
                    <span className="font-sans text-[10px] lg:text-[11px] font-semibold tracking-wide text-slate-200 light:text-slate-800 whitespace-nowrap">
                      {badge.name}
                    </span>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile / Tablet Tech Badges (Cleanly Below Portrait — Zero Face Overlap) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52 }}
            className="mt-4 flex lg:hidden flex-wrap items-center justify-center gap-2.5 z-30"
          >
            {HERO_TECH_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.name}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 rounded-xl border border-violet-500/35 light:border-violet-200 bg-[#0B1026]/85 light:bg-white/95 px-3 py-1.5 backdrop-blur-md shadow-md"
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: isLight ? badge.lightColor : badge.color }}
                  />
                  <span className="text-xs font-semibold text-slate-200 light:text-slate-800">
                    {badge.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* STEPS 5, 6 & 8: Left & Right Editorial Typography Columns + CTA + Socials */}
          <div className="relative lg:absolute lg:inset-x-0 lg:top-[44%] z-30 w-full mt-7 lg:mt-0 pointer-events-none">
            <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-7 md:gap-6 lg:gap-4">
              {/* LEFT SIDE: I AM HIMASHA + Tagline + Specializations + CTA Buttons */}
              <div className="md:col-span-6 lg:col-span-4 text-center md:text-left space-y-3.5 pointer-events-auto">
                <div>
                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-2xl sm:text-3xl lg:text-[2rem] xl:text-[2.25rem] font-extrabold uppercase tracking-[0.06em] text-white light:text-slate-900 leading-none"
                  >
                    I AM
                  </motion.p>

                  {/* Staggered character reveal on HIMASHA */}
                  <p
                    aria-label="HIMASHA"
                    className="mt-1 inline-flex flex-wrap justify-center md:justify-start font-display text-4xl sm:text-5xl lg:text-[2.85rem] xl:text-[3.7rem] font-extrabold uppercase tracking-tight leading-[0.94]"
                  >
                    {NAME_LETTERS.map((char, idx) => (
                      <motion.span
                        key={idx}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.38 + idx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="bg-gradient-to-r from-[#C026D3] via-[#8B5CF6] to-[#38BDF8] light:from-violet-700 light:via-purple-600 light:to-sky-600 bg-clip-text text-transparent drop-shadow-[0_6px_24px_rgba(139,92,246,0.35)] light:drop-shadow-none"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </p>
                </div>

                {/* Tagline */}
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.58 }}
                  className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-800 max-w-sm mx-auto md:mx-0"
                >
                  {PROFILE.tagline}
                </motion.p>

                {/* Specializations */}
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.66 }}
                  className="text-xs sm:text-[13px] font-medium text-violet-200/90 light:text-violet-700 max-w-sm mx-auto md:mx-0 leading-relaxed"
                >
                  Full-Stack Development &bull; UI/UX Design &bull; Creative Problem Solving
                </motion.p>

                {/* Subtle purple/cyan accent bar */}
                <motion.div
                  initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.72 }}
                  className="mx-auto md:mx-0 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-cyan-400"
                />

                {/* CTA Buttons (Appearing Last in Sequence) */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.8 }}
                  className="pt-1.5 flex flex-wrap items-center justify-center md:justify-start gap-3"
                >
                  <MagneticWrapper>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onNavigate('projects')}
                      className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 bg-[length:150%_auto] hover:bg-right px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_26px_rgba(139,92,246,0.48)] hover:shadow-[0_0_36px_rgba(56,189,248,0.55)] transition-all duration-300 cursor-pointer"
                    >
                      <span>Explore My Work</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </motion.button>
                  </MagneticWrapper>

                  <MagneticWrapper>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-2 rounded-full border border-violet-400/50 light:border-violet-300 bg-[#0B1026]/85 light:bg-white/95 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white light:text-slate-900 backdrop-blur-md hover:border-cyan-400/75 light:hover:border-violet-500 hover:bg-violet-500/15 light:hover:bg-violet-50 hover:shadow-[0_0_22px_rgba(139,92,246,0.3)] transition-all duration-300 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5 text-violet-300 light:text-violet-600" />
                      <span>Let&apos;s Connect</span>
                    </motion.button>
                  </MagneticWrapper>
                </motion.div>
              </div>

              {/* Center Spacer on Desktop to Keep Portrait Face & Torso Completely Clear */}
              <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

              {/* RIGHT SIDE: Semantic H1 "SOFTWARE ENGINEER" + Accent Underline + Social Icons */}
              <div className="md:col-span-6 lg:col-span-4 text-center md:text-right space-y-4 pointer-events-auto">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1 className="font-display italic text-3xl sm:text-4xl lg:text-[2.55rem] xl:text-[3.25rem] font-extrabold uppercase tracking-tight leading-[0.98]">
                    <span className="sr-only">{PROFILE.fullName} &mdash; </span>
                    <span className="block text-white light:text-slate-900 drop-shadow-[0_6px_24px_rgba(5,8,22,0.85)] light:drop-shadow-none">
                      SOFTWARE
                    </span>
                    <span className="block bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#22D3EE] light:from-violet-700 light:via-purple-600 light:to-sky-600 bg-clip-text text-transparent drop-shadow-[0_6px_24px_rgba(56,189,248,0.28)] light:drop-shadow-none">
                      ENGINEER
                    </span>
                  </h1>

                  {/* Signature curved-feel gradient underline under SOFTWARE ENGINEER */}
                  <div className="mt-2.5 flex justify-center md:justify-end">
                    <svg
                      width="190"
                      height="12"
                      viewBox="0 0 190 12"
                      fill="none"
                      aria-hidden="true"
                      className="overflow-visible"
                    >
                      <defs>
                        <linearGradient id={`sigLine-${svgUid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={isLight ? '#7C3AED' : '#8B5CF6'} stopOpacity="0.25" />
                          <stop offset="50%" stopColor={isLight ? '#6D28D9' : '#A855F7'} stopOpacity="1" />
                          <stop offset="100%" stopColor={isLight ? '#0284C7' : '#22D3EE'} stopOpacity="0.9" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 9C56 2.5 132 1.5 188 7.5"
                        stroke={`url(#sigLine-${svgUid})`}
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </motion.div>

                {/* Crawlable Social Media Links (Appearing Last in Sequence) */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.84 }}
                  className="flex items-center justify-center md:justify-end gap-2.5"
                >
                  {SOCIAL_LINKS.map((social) => {
                    const isMail = social.href?.startsWith('mailto:') ?? false;
                    const accessibleLabel =
                      social.id === 'email'
                        ? `Email ${PROFILE.fullName}`
                        : `${PROFILE.fullName} on ${social.label}`;

                    return (
                      <MagneticWrapper key={social.id} strength={0.28}>
                        {social.href ? (
                          <motion.a
                            href={social.href}
                            target={isMail ? undefined : '_blank'}
                            rel={isMail ? undefined : 'noopener noreferrer'}
                            whileHover={{ y: -2, scale: 1.09 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label={accessibleLabel}
                            title={accessibleLabel}
                            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 light:border-slate-200 bg-[#0B1026]/85 light:bg-white/95 text-slate-200 light:text-slate-700 backdrop-blur-md hover:border-cyan-400/75 light:hover:border-violet-500 hover:text-white light:hover:text-violet-700 hover:shadow-[0_0_20px_rgba(139,92,246,0.45)] light:shadow-sm transition-all cursor-pointer"
                          >
                            {renderSocialIcon(social.id)}
                          </motion.a>
                        ) : (
                          <motion.button
                            type="button"
                            whileHover={{ y: -2, scale: 1.09 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSocialClick(social)}
                            aria-label={`${accessibleLabel} (placeholder)`}
                            title={social.displayValue}
                            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 light:border-slate-200 bg-[#0B1026]/85 light:bg-white/95 text-slate-200 light:text-slate-700 backdrop-blur-md hover:border-cyan-400/75 light:hover:border-violet-500 hover:text-white light:hover:text-violet-700 transition-all cursor-pointer"
                          >
                            {renderSocialIcon(social.id)}
                          </motion.button>
                        )}
                      </MagneticWrapper>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            RECENT PROJECTS TRANSITION (Generous spacing below portrait)
           ============================================================ */}
        <div className="mt-10 sm:mt-14 pt-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-4 sm:gap-6"
          >
            <span className="h-[1px] flex-1 max-w-[180px] bg-gradient-to-r from-transparent via-violet-500/45 to-violet-400/80 light:to-violet-500/70" />
            <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(168,85,247,0.9)]" />
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-2 font-display text-sm sm:text-base font-bold uppercase tracking-[0.22em] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md px-1"
            >
              <span className="text-white light:text-slate-900">RECENT</span>
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-300 light:from-violet-700 light:to-sky-600 bg-clip-text text-transparent group-hover:brightness-125 transition">
                PROJECTS
              </span>
            </button>
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
            <span className="h-[1px] flex-1 max-w-[180px] bg-gradient-to-l from-transparent via-cyan-500/45 to-cyan-400/80 light:to-sky-500/70" />
          </motion.div>

          {/* Compact Staggered Quick-Jump Preview Cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {PROJECTS.map((project, idx) => {
              const preview = PREVIEW_ASSETS[project.thumbnailKey];
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  onClick={() => onNavigate('projects')}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="group relative overflow-hidden rounded-2xl p-[1px] text-left transition-shadow hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.45)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-r ${preview?.accent ?? 'from-violet-500/40 to-cyan-400/40'} opacity-65 group-hover:opacity-100 transition-opacity`}
                  />
                  <div className="relative flex items-center gap-3.5 rounded-[15px] bg-[#0B1026]/92 light:bg-white/95 p-2.5 backdrop-blur-md">
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 light:border-slate-200 bg-[#050816] light:bg-slate-100">
                      <img
                        src={preview?.image}
                        alt={`${project.shortTitle} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={`font-mono text-[10px] uppercase tracking-widest ${preview?.badge ?? 'text-violet-300'}`}>
                        {project.category}
                      </p>
                      <p className="truncate font-display text-sm font-bold text-white light:text-slate-900">
                        {project.shortTitle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 light:text-slate-500 group-hover:text-cyan-300 light:group-hover:text-violet-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
