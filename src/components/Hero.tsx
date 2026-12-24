import { useId } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram, FaJava } from 'react-icons/fa';
import { SiReact, SiJavascript, SiNodedotjs, SiMongodb } from 'react-icons/si';
import profileCutout from '../assets/himasha-profile-Photoroom.png';
import { PROFILE, SOCIAL_LINKS, SocialLink } from '../data/portfolio';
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
  tabletAndDesktopPos: string;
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
    glowClass: 'hover:border-cyan-400/80 hover:shadow-[0_0_28px_rgba(34,211,238,0.45)]',
    tabletAndDesktopPos:
      'md:top-[25%] md:left-[6%] lg:top-[7%] lg:left-[30%] min-[1200px]:top-[7%] min-[1200px]:left-[34%] xl:left-[35%] 2xl:left-[36%]',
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
    glowClass: 'hover:border-amber-400/80 hover:shadow-[0_0_28px_rgba(251,146,60,0.4)]',
    tabletAndDesktopPos:
      'md:top-[52%] md:left-[4%] lg:top-[26%] lg:left-[14%] min-[1200px]:top-[28%] min-[1200px]:left-[21%] xl:left-[22%] 2xl:left-[24%]',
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
    glowClass: 'hover:border-yellow-400/80 hover:shadow-[0_0_28px_rgba(250,204,21,0.38)]',
    tabletAndDesktopPos:
      'md:top-[24%] md:right-[6%] lg:top-[8%] lg:right-[30%] min-[1200px]:top-[8%] min-[1200px]:right-[34%] xl:right-[35%] 2xl:right-[36%]',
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
    glowClass: 'hover:border-emerald-400/80 hover:shadow-[0_0_28px_rgba(74,222,128,0.4)]',
    tabletAndDesktopPos:
      'md:top-[49%] md:right-[4%] lg:top-[26%] lg:right-[14%] min-[1200px]:top-[27%] min-[1200px]:right-[21%] xl:right-[22%] 2xl:right-[24%]',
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
    glowClass: 'hover:border-green-400/80 hover:shadow-[0_0_28px_rgba(71,162,72,0.42)]',
    tabletAndDesktopPos:
      'md:bottom-[8%] md:right-[10%] lg:bottom-[3%] lg:right-[21%] min-[1200px]:bottom-[4%] min-[1200px]:right-[26%] xl:right-[27%] 2xl:right-[28%]',
    entranceDelay: 0.74,
    floatDuration: 4.7,
    floatDelay: 0.55,
    floatOffset: -6,
  },
];

const HERO_PARTICLES = [
  { left: '12%', top: '20%', size: 4.5, color: 'bg-violet-400', duration: 4.2, delay: 0 },
  { left: '86%', top: '18%', size: 4, color: 'bg-cyan-400', duration: 4.8, delay: 0.6 },
  { left: '22%', top: '70%', size: 5.5, color: 'bg-purple-400', duration: 5.3, delay: 1.1 },
  { left: '80%', top: '68%', size: 4.5, color: 'bg-sky-400', duration: 4.5, delay: 0.4 },
  { left: '38%', top: '10%', size: 3.5, color: 'bg-cyan-300', duration: 3.9, delay: 0.9 },
  { left: '62%', top: '12%', size: 4, color: 'bg-violet-300', duration: 4.4, delay: 0.2 },
  { left: '16%', top: '44%', size: 3, color: 'bg-violet-300', duration: 5.0, delay: 1.4 },
  { left: '88%', top: '46%', size: 3.5, color: 'bg-cyan-300', duration: 4.6, delay: 0.8 },
];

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
      className="relative z-10 overflow-x-clip pt-2 pb-10 sm:pt-4 sm:pb-12 md:pt-5 md:pb-14 lg:pt-4 lg:pb-16 min-[1200px]:pb-20"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 md:px-8 lg:px-10">
        {/* ============================================================
            RESPONSIVE EDITORIAL STAGE
            - Mobile (320-767): Dedicated compact visual + stacked ordered content
            - Tablet Portrait (768-1023): Centered portrait w/ wing badges + 2-col below
            - Tablet Landscape (1024-1199): Balanced flanked composition
            - Desktop (1200+): Preserved editorial desktop design
           ============================================================ */}
        <div className="relative mx-auto flex flex-col items-center lg:min-h-[545px] lg:justify-end min-[1200px]:min-h-[640px] xl:min-h-[650px] 2xl:min-h-[690px]">
          {/* ==========================================================
              DEDICATED PORTRAIT & ORBIT STAGE
              All glow, orbital rings, and "Hey, there" stay strictly locked
              around the portrait container at every screen size.
             ========================================================== */}
          <div className="relative flex w-full flex-col items-center justify-center">
            {/* Ambient Radial Glow + Hero Particles Locked to Portrait Stage */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
            >
              <div className="h-[260px] w-[260px] min-[375px]:h-[310px] min-[375px]:w-[310px] sm:h-[400px] sm:w-[400px] md:h-[440px] md:w-[440px] lg:h-[500px] lg:w-[500px] min-[1200px]:h-[580px] min-[1200px]:w-[580px] max-w-[92vw] rounded-full bg-gradient-to-tr from-violet-600/35 via-purple-500/22 to-cyan-400/30 light:from-violet-400/22 light:via-purple-300/18 light:to-sky-300/25 blur-3xl" />
              <div className="absolute bottom-0 h-20 sm:h-24 lg:h-28 w-[240px] min-[375px]:w-[300px] sm:w-[420px] md:w-[460px] min-[1200px]:w-[580px] max-w-[92vw] rounded-full bg-gradient-to-r from-violet-600/25 via-indigo-500/25 to-cyan-400/25 light:from-violet-300/25 light:via-purple-200/25 light:to-sky-300/25 blur-2xl" />

              {HERO_PARTICLES.map((p, idx) => (
                <motion.span
                  key={idx}
                  style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [-6, 6, -6], opacity: [0.3, 0.9, 0.3], scale: [0.9, 1.15, 0.9] }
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

            {/* Circular & Elliptical Orbital Rings Strictly Centered on Portrait */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={shouldReduceMotion ? undefined : { x: orbitShiftX, y: orbitShiftY }}
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
            >
              {/* Primary glowing neon circular ring */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="relative flex h-[245px] w-[245px] min-[375px]:h-[285px] min-[375px]:w-[285px] sm:h-[355px] sm:w-[355px] md:h-[380px] md:w-[380px] lg:h-[430px] lg:w-[430px] min-[1200px]:h-[490px] min-[1200px]:w-[490px] xl:h-[520px] xl:w-[520px] max-w-[84vw] items-center justify-center"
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
                className="absolute flex h-[285px] w-[285px] min-[375px]:h-[330px] min-[375px]:w-[330px] sm:h-[415px] sm:w-[415px] md:h-[445px] md:w-[445px] lg:h-[500px] lg:w-[500px] min-[1200px]:h-[575px] min-[1200px]:w-[575px] xl:h-[605px] xl:w-[605px] max-w-[92vw] items-center justify-center"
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

              {/* Tilted Elliptical Orbital Ring 1 (Tucked cleanly at portrait bottom horizon) */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { scale: [1, 1.02, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-2 sm:bottom-3 lg:bottom-2 flex h-[115px] w-[275px] min-[375px]:h-[135px] min-[375px]:w-[325px] sm:h-[170px] sm:w-[430px] md:h-[190px] md:w-[465px] lg:h-[225px] lg:w-[550px] min-[1200px]:h-[260px] min-[1200px]:w-[640px] max-w-[94vw] -rotate-[10deg] items-center justify-center"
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

              {/* Tilted Elliptical Orbital Ring 2 */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { scale: [1.015, 0.99, 1.015], opacity: [0.5, 0.85, 0.5] }}
                transition={{ duration: 6.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-4 sm:bottom-5 lg:bottom-6 flex h-[108px] w-[265px] min-[375px]:h-[125px] min-[375px]:w-[315px] sm:h-[160px] sm:w-[415px] md:h-[180px] md:w-[450px] lg:h-[210px] lg:w-[530px] min-[1200px]:h-[245px] min-[1200px]:w-[620px] max-w-[92vw] rotate-[8deg] items-center justify-center"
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

            {/* Editorial Italic Serif "Hey," ... "there" Behind Upper Portrait */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 min-[375px]:top-2 sm:top-4 md:top-5 lg:top-7 min-[1200px]:top-8 inset-x-0 z-10 flex items-center justify-center select-none"
            >
              <div className="flex w-full items-center justify-center gap-6 min-[375px]:gap-10 sm:gap-20 md:gap-[205px] lg:gap-[325px] min-[1200px]:gap-[355px] xl:gap-[390px] 2xl:gap-[425px]">
                <span className="inline-block px-2 min-[375px]:px-3 sm:px-4 py-1 sm:py-2 font-serif italic font-semibold tracking-tight text-[1.95rem] min-[375px]:text-[2.3rem] sm:text-[3.5rem] md:text-[4.65rem] lg:text-[5.5rem] min-[1200px]:text-[6.6rem] xl:text-[7.25rem] 2xl:text-[8rem] leading-[1.16] bg-gradient-to-br from-[#8B5CF6] via-[#A855F7] to-[#6366F1] light:from-violet-600/45 light:via-purple-500/40 light:to-indigo-500/45 bg-clip-text text-transparent opacity-85 light:opacity-90 drop-shadow-[0_0_28px_rgba(139,92,246,0.3)] whitespace-nowrap">
                  Hey,
                </span>
                <span className="inline-block px-2 min-[375px]:px-3 sm:px-5 py-1 sm:py-2 font-serif italic font-semibold tracking-tight text-[1.95rem] min-[375px]:text-[2.3rem] sm:text-[3.5rem] md:text-[4.65rem] lg:text-[5.5rem] min-[1200px]:text-[6.6rem] xl:text-[7.25rem] 2xl:text-[8rem] leading-[1.16] bg-gradient-to-bl from-[#38BDF8] via-[#818CF8] to-[#A855F7] light:from-sky-600/45 light:via-indigo-500/40 light:to-violet-600/45 bg-clip-text text-transparent opacity-85 light:opacity-90 drop-shadow-[0_0_28px_rgba(56,189,248,0.28)] whitespace-nowrap">
                  there
                </span>
              </div>
            </motion.div>

            {/* Centered Original Cutout Portrait (Responsive ~380-480px mobile height, full 1200px+ desktop) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={
                shouldReduceMotion
                  ? undefined
                  : { perspective: 1200, rotateX: portraitRotateX, rotateY: portraitRotateY }
              }
              className="relative z-20 flex w-full justify-center pt-5 min-[375px]:pt-6 sm:pt-7 md:pt-6 lg:pt-4 min-[1200px]:pt-2"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [-4, 4, -4] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-[280px] min-[375px]:w-[328px] min-[430px]:w-[366px] sm:w-[395px] md:w-[390px] lg:w-[435px] min-[1200px]:w-[530px] xl:w-[545px] 2xl:w-[575px] max-w-full"
              >
                <img
                  src={profileCutout}
                  alt="Himasha Kashmira (HimaKash) — Software Engineer, Full-Stack Developer, and UI/UX Designer"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="block w-full h-auto object-contain select-none portrait-cutout-mask drop-shadow-[0_22px_45px_rgba(5,8,22,0.8)] light:drop-shadow-[0_18px_36px_rgba(15,23,42,0.18)]"
                />
              </motion.div>
            </motion.div>

            {/* Tablet & Desktop Floating Technology Badges Around Portrait (768px+) */}
            <div className="pointer-events-none hidden md:block absolute inset-0 z-30">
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
                    className={`absolute ${badge.tabletAndDesktopPos}`}
                  >
                    <motion.div
                      animate={shouldReduceMotion ? undefined : { y: [0, badge.floatOffset, 0] }}
                      transition={{
                        duration: badge.floatDuration,
                        delay: badge.floatDelay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.1, y: -4 }}
                      className={`pointer-events-auto flex w-[74px] lg:w-[80px] xl:w-[86px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-violet-500/35 light:border-violet-200 bg-[#0B1026]/85 light:bg-white/92 px-2 py-2 lg:px-2.5 lg:py-2.5 backdrop-blur-xl shadow-[0_12px_30px_rgba(2,6,23,0.78)] light:shadow-[0_10px_25px_rgba(15,23,42,0.1)] transition-all duration-300 cursor-default ${badge.glowClass}`}
                    >
                      <Icon
                        className="h-5 w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7"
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
          </div>

          {/* Mobile Compact Tech Badges Bar (320-767px — Tucked cleanly below portrait edge) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-1 flex md:hidden w-full flex-wrap items-center justify-center gap-1.5 min-[375px]:gap-2 z-30 max-w-md"
          >
            {HERO_TECH_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.name}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-1.5 rounded-full border border-violet-500/35 light:border-violet-200 bg-[#0B1026]/88 light:bg-white/95 px-2.5 py-1 backdrop-blur-md shadow-[0_6px_18px_rgba(5,8,22,0.55)] light:shadow-sm"
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: isLight ? badge.lightColor : badge.color }}
                  />
                  <span className="text-[11px] font-semibold text-slate-200 light:text-slate-800 whitespace-nowrap">
                    {badge.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* ==========================================================
              TYPOGRAPHY COLUMNS + ACTIONS + SOCIAL LINKS
              - Mobile (< 768px): Flex column ordered right beneath visual
                ("I AM HIMASHA" -> "SOFTWARE ENGINEER" -> Tagline/CTAs -> Socials)
              - Tablet Portrait (768-1023px): Clean 2-column grid beneath portrait
              - Tablet Landscape (1024-1199px) & Desktop (1200px+):
                Flanked Left & Right composition around lower portrait
             ========================================================== */}
          <div className="relative z-30 w-full mt-4 sm:mt-5 md:mt-6 lg:mt-0 lg:absolute lg:inset-x-0 lg:top-[48%] lg:pointer-events-none">
            <div className="flex flex-col items-center gap-3.5 md:grid md:grid-cols-12 md:items-center lg:items-start md:gap-6 lg:gap-4">
              {/* LEFT GROUP: On mobile uses display:contents so H1 sits directly after HIMASHA */}
              <div className="contents md:col-span-6 lg:col-span-5 min-[1200px]:col-span-4 md:flex md:flex-col md:text-left md:space-y-3.5 md:pointer-events-auto">
                {/* Order 1 (Mobile): I AM HIMASHA */}
                <div className="order-1 text-center md:text-left">
                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-lg min-[375px]:text-xl sm:text-2xl md:text-[1.75rem] lg:text-[1.9rem] min-[1200px]:text-[2.2rem] xl:text-[2.35rem] font-extrabold uppercase tracking-[0.1em] md:tracking-[0.08em] text-white light:text-slate-900 leading-tight"
                  >
                    I AM
                  </motion.p>

                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      backgroundPosition: shouldReduceMotion
                        ? '0% 50%'
                        : ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                      opacity: { duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] },
                      x: { duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] },
                      backgroundPosition: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="inline-block py-0.5 px-1 md:px-0 md:pr-2 font-display text-[2.2rem] min-[375px]:text-[2.65rem] sm:text-5xl md:text-[3.25rem] lg:text-[3rem] min-[1200px]:text-[3.7rem] xl:text-[3.95rem] 2xl:text-[4.25rem] font-extrabold uppercase tracking-tight leading-[1.06] bg-gradient-to-r from-[#E879F9] via-[#8B5CF6] to-[#38BDF8] light:from-violet-700 light:via-purple-600 light:to-sky-600 bg-[length:180%_auto] bg-clip-text text-transparent drop-shadow-[0_6px_26px_rgba(139,92,246,0.35)] light:drop-shadow-none sm:whitespace-nowrap"
                  >
                    HIMASHA
                  </motion.p>
                </div>

                {/* Order 3 (Mobile): Tagline + Specializations + Accent Bar + Buttons */}
                <div className="order-3 w-full text-center md:text-left space-y-2.5 md:space-y-3">
                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.54 }}
                    className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-800 max-w-sm mx-auto md:mx-0 leading-snug"
                  >
                    {PROFILE.tagline}
                  </motion.p>

                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.62 }}
                    className="text-xs sm:text-[13px] font-medium text-violet-200/90 light:text-violet-700 max-w-sm md:max-w-md mx-auto md:mx-0 leading-relaxed"
                  >
                    Full-Stack Development &bull; UI/UX Design &bull; Creative Problem Solving
                  </motion.p>

                  <motion.div
                    initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.68 }}
                    className="mx-auto md:mx-0 h-[3px] w-20 origin-center md:origin-left rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-cyan-400"
                  />

                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.76 }}
                    className="pt-1.5 flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3"
                  >
                    <MagneticWrapper>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onNavigate('projects')}
                        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 bg-[length:150%_auto] hover:bg-right px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_26px_rgba(139,92,246,0.48)] hover:shadow-[0_0_36px_rgba(56,189,248,0.55)] transition-all duration-300 cursor-pointer whitespace-nowrap"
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
                        className="inline-flex items-center gap-2 rounded-full border border-violet-400/50 light:border-violet-300 bg-[#0B1026]/85 light:bg-white/95 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white light:text-slate-900 backdrop-blur-md hover:border-cyan-400/75 light:hover:border-violet-500 hover:bg-violet-500/15 light:hover:bg-violet-50 hover:shadow-[0_0_22px_rgba(139,92,246,0.3)] transition-all duration-300 cursor-pointer whitespace-nowrap"
                      >
                        <Send className="h-3.5 w-3.5 text-violet-300 light:text-violet-600" />
                        <span>Let&apos;s Connect</span>
                      </motion.button>
                    </MagneticWrapper>
                  </motion.div>
                </div>
              </div>

              {/* Center Spacer for Flanked Tablet Landscape (1024+) & Desktop (1200+) */}
              <div className="hidden lg:block lg:col-span-2 min-[1200px]:col-span-4" aria-hidden="true" />

              {/* RIGHT GROUP: Semantic H1 "SOFTWARE ENGINEER" + Curved Underline + Socials */}
              <div className="contents md:col-span-6 lg:col-span-5 min-[1200px]:col-span-4 md:flex md:flex-col md:text-right md:space-y-4 md:pointer-events-auto">
                {/* Order 2 (Mobile): SOFTWARE ENGINEER sits directly beneath HIMASHA */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="order-2 text-center md:text-right"
                >
                  <h1 className="font-display italic text-[1.45rem] min-[375px]:text-[1.7rem] sm:text-3xl md:text-[2.6rem] lg:text-[2.75rem] min-[1200px]:text-[3.4rem] xl:text-[3.65rem] 2xl:text-[4rem] font-extrabold uppercase tracking-tight leading-[1.08] flex flex-wrap items-center justify-center gap-x-2 md:block">
                    <span className="sr-only">{PROFILE.fullName} &mdash; </span>
                    <span className="inline-block md:block py-0.5 px-1 md:px-0 md:pr-3 text-white light:text-slate-900 drop-shadow-[0_6px_26px_rgba(5,8,22,0.85)] light:drop-shadow-none sm:whitespace-nowrap">
                      SOFTWARE
                    </span>
                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                      }
                      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-block py-0.5 md:py-1 px-1.5 md:px-0 md:pr-4 bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#22D3EE] light:from-violet-700 light:via-purple-600 light:to-sky-600 bg-[length:180%_auto] bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(56,189,248,0.3)] light:drop-shadow-none sm:whitespace-nowrap"
                    >
                      ENGINEER
                    </motion.span>
                  </h1>

                  {/* Signature curved gradient underline */}
                  <div className="mt-1.5 md:mt-2 flex justify-center md:justify-end">
                    <svg
                      width="180"
                      height="10"
                      viewBox="0 0 210 12"
                      fill="none"
                      aria-hidden="true"
                      className="md:w-[205px] md:h-[12px] overflow-visible"
                    >
                      <defs>
                        <linearGradient id={`sigLine-${svgUid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={isLight ? '#7C3AED' : '#8B5CF6'} stopOpacity="0.25" />
                          <stop offset="50%" stopColor={isLight ? '#6D28D9' : '#A855F7'} stopOpacity="1" />
                          <stop offset="100%" stopColor={isLight ? '#0284C7' : '#22D3EE'} stopOpacity="0.95" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 9C64 2.5 148 1.5 208 7.5"
                        stroke={`url(#sigLine-${svgUid})`}
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </motion.div>

                {/* Order 4 (Mobile): Crawlable Social Media Links */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.8 }}
                  className="order-4 pt-1 md:pt-0 flex flex-wrap items-center justify-center md:justify-end gap-2.5"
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
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 light:border-slate-200 bg-[#0B1026]/85 light:bg-white/95 text-slate-200 light:text-slate-700 backdrop-blur-md hover:border-cyan-400/75 light:hover:border-violet-500 hover:text-white light:hover:text-violet-700 hover:shadow-[0_0_20px_rgba(139,92,246,0.45)] light:shadow-sm transition-all cursor-pointer"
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
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 light:border-slate-200 bg-[#0B1026]/85 light:bg-white/95 text-slate-200 light:text-slate-700 backdrop-blur-md hover:border-cyan-400/75 light:hover:border-violet-500 hover:text-white light:hover:text-violet-700 transition-all cursor-pointer"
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
      </div>
    </section>
  );
}
