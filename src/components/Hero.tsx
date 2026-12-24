import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Download, Mail, Send, ChevronDown } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram, FaJava } from 'react-icons/fa';
import { SiReact, SiJavascript, SiNodedotjs, SiMongodb } from 'react-icons/si';
import profileImage from '../assets/himasha-kashmira-software-engineer-portrait.jpeg';
import { PROFILE, SOCIAL_LINKS, SocialLink } from '../data/portfolio';
import { MagneticWrapper } from './ui/MagneticWrapper';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenCv: () => void;
  onSocialClick: (social: SocialLink) => void;
}

function useTypingEffect(words: string[], disabled: boolean | null) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(disabled ? words[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (disabled) {
      setText(words[0]);
      return;
    }

    const currentWord = words[wordIndex % words.length];
    const speed = isDeleting ? 42 : 76;

    const timer = window.setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        window.setTimeout(() => setIsDeleting(true), 1400);
        return;
      }

      if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        return;
      }

      setText(
        isDeleting
          ? currentWord.slice(0, text.length - 1)
          : currentWord.slice(0, text.length + 1)
      );
    }, speed);

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, disabled]);

  return text;
}

const ORBITAL_ICONS = [
  {
    name: 'Java',
    icon: FaJava,
    color: '#F89820',
    positionClass: 'top-3 left-2 sm:top-6 sm:-left-4',
    floatDelay: 0,
  },
  {
    name: 'React',
    icon: SiReact,
    color: '#61DAFB',
    positionClass: 'top-4 right-1 sm:top-8 sm:-right-4',
    floatDelay: 0.7,
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    color: '#F7DF1E',
    positionClass: 'top-1/2 -left-2 sm:-left-7 -translate-y-1/2',
    floatDelay: 1.4,
  },
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    color: '#5FA04E',
    positionClass: 'bottom-16 -right-1 sm:bottom-20 sm:-right-6',
    floatDelay: 0.4,
  },
  {
    name: 'MongoDB',
    icon: SiMongodb,
    color: '#47A248',
    positionClass: 'bottom-4 left-4 sm:bottom-8 sm:left-0',
    floatDelay: 1.1,
  },
];

export function Hero({ onNavigate, onOpenCv, onSocialClick }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const typedRole = useTypingEffect(PROFILE.typingRoles, shouldReduceMotion);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });
  const orbitShiftX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const orbitShiftY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const portraitRotateY = useTransform(smoothX, [-1, 1], [-4, 4]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [4, -4]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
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
      className="relative z-10 flex min-h-[calc(100vh-4.5rem)] items-center pt-10 pb-16 sm:pt-12 sm:pb-20 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-violet-500/35 light:border-violet-200 bg-[#0B1026]/85 light:bg-white/90 px-4 py-1.5 backdrop-blur-md mb-5 shadow-[0_0_24px_rgba(139,92,246,0.18)] light:shadow-[0_6px_20px_rgba(124,58,237,0.1)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 light:bg-violet-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-400 light:bg-violet-600" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-violet-200 light:text-violet-700 uppercase">
                {PROFILE.greeting}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.55rem] font-extrabold tracking-tight text-white leading-[1.04]"
            >
              <span className="sr-only">{PROFILE.fullName} &mdash; </span>
              <span className="text-gradient-primary">Software</span>{' '}
              <span className="text-gradient-accent">Engineer</span>
            </motion.h1>

            {/* Main Brand Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-3 text-lg sm:text-xl md:text-2xl font-display font-semibold text-slate-100 light:text-slate-800"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Animated Rotating Specialization */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-3.5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 light:border-violet-200 bg-[#0B1026]/80 light:bg-white/90 px-3.5 py-1.5 backdrop-blur-md light:shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400 light:bg-violet-600" />
                <span className="font-mono text-xs sm:text-sm text-sky-300 light:text-violet-700 font-medium">
                  {typedRole}
                </span>
                {!shouldReduceMotion && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.85, repeat: Infinity }}
                    className="inline-block h-4 w-[2px] bg-violet-400 light:bg-violet-600"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 light:text-slate-600">
                {PROFILE.specializations.map((spec, idx) => (
                  <span key={spec} className="inline-flex items-center gap-1.5">
                    {idx > 0 && <span className="text-violet-500/60">&bull;</span>}
                    <span className="hover:text-violet-200 light:hover:text-violet-700 transition-colors">{spec}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-4 text-sm sm:text-base lg:text-[1.05rem] text-slate-300 light:text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Magnetic Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <MagneticWrapper>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('projects')}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-sky-500 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.45)] hover:shadow-[0_0_38px_rgba(56,189,248,0.45)] transition-all cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </MagneticWrapper>

              <MagneticWrapper>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 light:border-violet-300 bg-[#0B1026]/85 light:bg-white/95 px-6 py-3 text-sm sm:text-base font-semibold text-white light:text-slate-900 backdrop-blur-md hover:border-sky-400/60 light:hover:border-violet-500 hover:bg-violet-500/15 light:hover:bg-violet-50 light:shadow-sm transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4 text-violet-300 light:text-violet-600" />
                  <span>Let&apos;s Connect</span>
                </motion.button>
              </MagneticWrapper>

              <MagneticWrapper>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 light:border-slate-200 bg-white/[0.03] light:bg-white/90 px-5 py-3 text-sm sm:text-base font-medium text-slate-200 light:text-slate-700 hover:border-violet-400/50 light:hover:border-violet-400 hover:text-white light:hover:text-slate-950 hover:bg-white/[0.08] light:hover:bg-violet-50 light:shadow-sm transition-all cursor-pointer"
                >
                  <Download className="h-4 w-4 text-violet-300 light:text-violet-600" />
                  <span>Download CV</span>
                </motion.button>
              </MagneticWrapper>
            </motion.div>

            {/* Social Media Icons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.58 }}
              className="mt-7 flex items-center justify-center lg:justify-start gap-3"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500 mr-1">
                Connect
              </span>
              {SOCIAL_LINKS.map((social) => {
                const isMail = social.href?.startsWith('mailto:') ?? false;
                const accessibleLabel =
                  social.id === 'email'
                    ? `Email ${PROFILE.fullName}`
                    : `${PROFILE.fullName} on ${social.label}`;

                return (
                  <MagneticWrapper key={social.id} strength={0.3}>
                    {social.href ? (
                      <motion.a
                        href={social.href}
                        target={isMail ? undefined : '_blank'}
                        rel={isMail ? undefined : 'noopener noreferrer'}
                        whileHover={{ y: -2, scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label={accessibleLabel}
                        title={accessibleLabel}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 light:border-slate-200 bg-[#0B1026]/85 light:bg-white text-slate-300 light:text-slate-700 hover:border-violet-400/70 light:hover:border-violet-500 hover:text-white light:hover:text-violet-700 hover:shadow-[0_0_18px_rgba(139,92,246,0.4)] light:shadow-sm transition-all cursor-pointer"
                      >
                        {renderSocialIcon(social.id)}
                      </motion.a>
                    ) : (
                      <motion.button
                        type="button"
                        whileHover={{ y: -2, scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSocialClick(social)}
                        aria-label={`${accessibleLabel} (placeholder)`}
                        title={social.displayValue}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 light:border-slate-200 bg-[#0B1026]/85 light:bg-white text-slate-300 light:text-slate-700 hover:border-violet-400/70 light:hover:border-violet-500 hover:text-white light:hover:text-violet-700 hover:shadow-[0_0_18px_rgba(139,92,246,0.4)] light:shadow-sm transition-all cursor-pointer"
                      >
                        {renderSocialIcon(social.id)}
                      </motion.button>
                    )}
                  </MagneticWrapper>
                );
              })}
            </motion.div>
          </div>

          {/* Right Portrait & 3D Orbital Showcase (Uses original blazer profile photo) */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX: portraitRotateX,
                      rotateY: portraitRotateY,
                      transformPerspective: 1000,
                    }
              }
              className="relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[420px] aspect-[4/4.6] flex items-center justify-center"
            >
              {/* Dual-tone gradient lighting behind portrait */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-violet-600/35 via-purple-500/20 to-sky-500/25 blur-3xl" />

              {/* Tilted Glowing Orbital Rings */}
              <motion.div
                style={shouldReduceMotion ? undefined : { x: orbitShiftX, y: orbitShiftY }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="absolute h-[88%] w-[104%] rounded-full border border-violet-400/35 shadow-[0_0_25px_rgba(139,92,246,0.22)] [transform:rotateX(68deg)_rotateY(-18deg)]"
                />
                <motion.div
                  animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  className="absolute h-[96%] w-[96%] rounded-full border border-dashed border-sky-400/25 [transform:rotateX(58deg)_rotateY(22deg)]"
                />
              </motion.div>

              {/* Floating Cutout-Style Portrait Container */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [-6, 6, -6] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-[82%] h-[90%] rounded-[2.4rem] p-[2px] bg-gradient-to-b from-violet-400/65 via-sky-400/30 to-transparent shadow-[0_25px_75px_-15px_rgba(139,92,246,0.48)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[2.3rem] bg-gradient-to-b from-[#131b3d] via-[#0B1026] to-[#050816] light:from-violet-100 light:via-white light:to-[#F8FAFC]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(168,85,247,0.34),transparent_65%)] light:bg-[radial-gradient(circle_at_50%_28%,rgba(139,92,246,0.2),transparent_65%)]" />

                  <img
                    src={profileImage}
                    alt="Himasha Kashmira (HimaKash) — Software Engineer, Full-Stack Developer, and UI/UX Designer"
                    className="relative z-10 h-full w-full object-cover object-top portrait-cutout-mask"
                    loading="eager"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#050816] via-[#050816]/65 light:from-[#F8FAFC] light:via-[#F8FAFC]/70 to-transparent" />

                  <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full border border-violet-400/35 light:border-violet-300 bg-[#050816]/85 light:bg-white/95 px-3.5 py-1 backdrop-blur-md whitespace-nowrap shadow-[0_0_20px_rgba(139,92,246,0.25)] light:shadow-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400 light:bg-violet-600" />
                    <span className="font-mono text-[11px] font-medium text-slate-200 light:text-slate-800">
                      {PROFILE.brandName} &bull; {PROFILE.primaryRole}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Tech Icons Orbiting Profile */}
              {ORBITAL_ICONS.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    style={shouldReduceMotion ? undefined : { x: orbitShiftX, y: orbitShiftY }}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [-5, 5, -5] }
                    }
                    transition={{
                      duration: 4.2,
                      delay: item.floatDelay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`absolute z-20 ${item.positionClass}`}
                    title={item.name}
                  >
                    <div className="flex items-center gap-1.5 rounded-xl border border-violet-500/35 light:border-violet-200 bg-[#0B1026]/90 light:bg-white/95 px-2.5 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(5,8,22,0.85),0_0_16px_rgba(139,92,246,0.22)] light:shadow-[0_10px_24px_rgba(15,23,42,0.12)] hover:border-sky-400/60 light:hover:border-violet-400 transition-colors">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: item.color }} />
                      <span className="hidden sm:inline font-mono text-[11px] font-medium text-slate-200 light:text-slate-800">
                        {item.name}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-10 hidden sm:flex justify-center"
        >
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="group flex flex-col items-center gap-1.5 text-slate-400 light:text-slate-500 hover:text-violet-300 light:hover:text-violet-700 transition-colors cursor-pointer"
            aria-label="Scroll to About Me section"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.22em]">Scroll</span>
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-5 items-start justify-center rounded-full border border-violet-500/35 light:border-violet-300 p-1"
            >
              <ChevronDown className="h-3.5 w-3.5 text-violet-300 light:text-violet-600" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
