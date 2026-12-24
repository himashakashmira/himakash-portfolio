import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Download, Mail, Send, ChevronDown } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram, FaJava } from 'react-icons/fa';
import { SiReact, SiTypescript, SiNodedotjs, SiMongodb, SiFigma } from 'react-icons/si';
import profileCutout from '../assets/himasha-profile-Photoroom.png';
import { PROFILE, SOCIAL_LINKS, SocialLink } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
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
    name: 'React',
    icon: SiReact,
    color: '#61DAFB',
    lightColor: '#0284C7',
    pos: 'top-[12%] left-[12%] sm:left-[22%] md:left-[27%]',
    delay: 0,
  },
  {
    name: 'TypeScript',
    icon: SiTypescript,
    color: '#60A5FA',
    lightColor: '#2563EB',
    pos: 'top-[14%] right-[12%] sm:right-[22%] md:right-[27%]',
    delay: 0.6,
  },
  {
    name: 'Java',
    icon: FaJava,
    color: '#FB923C',
    lightColor: '#EA580C',
    pos: 'top-[42%] left-[6%] sm:left-[15%] md:left-[22%]',
    delay: 1.1,
  },
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    color: '#4ADE80',
    lightColor: '#16A34A',
    pos: 'top-[44%] right-[6%] sm:right-[15%] md:right-[22%]',
    delay: 0.4,
  },
  {
    name: 'MongoDB',
    icon: SiMongodb,
    color: '#47A248',
    lightColor: '#15803D',
    pos: 'bottom-[24%] left-[14%] sm:left-[24%] hidden sm:flex',
    delay: 0.9,
  },
  {
    name: 'Figma',
    icon: SiFigma,
    color: '#F472B6',
    lightColor: '#DB2777',
    pos: 'bottom-[26%] right-[14%] sm:right-[24%] hidden sm:flex',
    delay: 1.3,
  },
];

const HERO_PARTICLES = [
  { left: '18%', top: '26%', size: 4, delay: 0 },
  { left: '82%', top: '24%', size: 3.5, delay: 0.8 },
  { left: '26%', top: '62%', size: 3, delay: 1.4 },
  { left: '74%', top: '60%', size: 4, delay: 0.5 },
  { left: '42%', top: '14%', size: 3, delay: 1.1 },
  { left: '58%', top: '16%', size: 2.5, delay: 0.3 },
];

export function Hero({ onNavigate, onOpenCv, onSocialClick }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();
  const typedRole = useTypingEffect(PROFILE.typingRoles, shouldReduceMotion);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });
  const orbitShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const orbitShiftY = useTransform(smoothY, [-1, 1], [-10, 10]);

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
      className="relative z-10 overflow-x-clip pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pt-6 lg:pb-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Composition Stage */}
        <div className="relative mx-auto flex min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex-col items-center justify-end">
          {/* LAYER 0: Purple & Cyan Glow + Animated Circular Rings Behind Portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-4 bottom-12 z-0 flex items-center justify-center"
          >
            {/* Ambient radial glow */}
            <div className="h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] lg:h-[520px] lg:w-[520px] rounded-full bg-gradient-to-tr from-violet-600/32 via-purple-500/20 to-cyan-400/28 light:from-violet-400/22 light:via-purple-300/18 light:to-sky-300/25 blur-3xl" />

            {/* Animated circular orbital rings */}
            <motion.div
              style={shouldReduceMotion ? undefined : { x: orbitShiftX, y: orbitShiftY }}
              className="absolute flex items-center justify-center"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] lg:h-[490px] lg:w-[490px] rounded-full border border-violet-400/30 light:border-violet-400/40 shadow-[0_0_30px_rgba(139,92,246,0.2)]"
              />
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                className="absolute h-[350px] w-[350px] sm:h-[490px] sm:w-[490px] lg:h-[570px] lg:w-[570px] rounded-full border border-dashed border-cyan-400/25 light:border-sky-400/35"
              />
            </motion.div>

            {/* Subtle floating hero particles */}
            {HERO_PARTICLES.map((p, idx) => (
              <motion.span
                key={idx}
                style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [-6, 6, -6], opacity: [0.35, 0.9, 0.35] }
                }
                transition={{
                  duration: 3.8 + idx * 0.4,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-violet-300 light:bg-violet-500 shadow-[0_0_10px_rgba(168,85,247,0.85)]"
              />
            ))}
          </div>

          {/* LAYER 1 (Behind Portrait): Large Editorial Italic Serif "Hey, there" */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute top-2 sm:top-4 lg:top-2 inset-x-0 z-10 flex justify-center select-none"
          >
            <span className="font-serif italic font-semibold tracking-tight text-[3.6rem] sm:text-[5.75rem] md:text-[7.25rem] lg:text-[8.75rem] xl:text-[9.75rem] leading-none text-white/[0.14] light:text-violet-950/[0.11] drop-shadow-[0_0_30px_rgba(139,92,246,0.22)] whitespace-nowrap">
              Hey, there
            </span>
          </motion.div>

          {/* Small Floating Technology Icons Around Portrait */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {ORBITAL_ICONS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  style={shouldReduceMotion ? undefined : { x: orbitShiftX, y: orbitShiftY }}
                  animate={shouldReduceMotion ? undefined : { y: [-4, 4, -4] }}
                  transition={{
                    duration: 4.5,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  title={item.name}
                  className={`absolute ${item.pos} flex items-center justify-center h-9 w-9 sm:h-11 sm:w-11 rounded-2xl border border-violet-500/30 light:border-violet-200 bg-[#0B1026]/80 light:bg-white/90 backdrop-blur-md shadow-[0_10px_24px_rgba(5,8,22,0.75)] light:shadow-[0_8px_20px_rgba(15,23,42,0.08)]`}
                >
                  <Icon
                    className="h-4 w-4 sm:h-5 sm:w-5"
                    style={{ color: isLight ? item.lightColor : item.color }}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* LAYER 2 (Focal Point): Large Centered Cutout Portrait (object-fit: contain, NO card/frame) */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex justify-center w-full mt-10 sm:mt-12 lg:mt-10"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-[290px] sm:w-[370px] md:w-[430px] lg:w-[480px] xl:w-[515px] h-[380px] sm:h-[470px] md:h-[520px] lg:h-[570px] xl:h-[600px]"
            >
              <img
                src={profileCutout}
                alt="Himasha Kashmira (HimaKash) — Software Engineer, Full-Stack Developer, and UI/UX Designer"
                loading="eager"
                className="h-full w-full object-contain object-bottom portrait-cutout-mask drop-shadow-[0_20px_45px_rgba(5,8,22,0.75)] light:drop-shadow-[0_18px_36px_rgba(15,23,42,0.18)]"
              />
              {/* Seamless bottom fade into hero background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-[#050816] via-[#050816]/75 light:from-[#F8FAFC] light:via-[#F8FAFC]/80 to-transparent"
              />
            </motion.div>
          </motion.div>

          {/* LAYER 3 (Overlapping Desktop Editorial Left & Right Typography + Bottom Controls) */}
          <div className="relative md:absolute md:inset-x-0 md:bottom-6 z-30 w-full mt-2 md:mt-0">
            <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-6 md:gap-4">
              {/* LEFT SIDE: "I AM HIMASHA" + Tagline + Buttons */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="md:col-span-5 text-center md:text-left space-y-3"
              >
                <div>
                  <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-violet-300 light:text-violet-700">
                    I AM
                  </p>
                  <p className="mt-1 font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold uppercase tracking-tight leading-[0.95] bg-gradient-to-r from-white via-violet-200 to-cyan-300 light:from-slate-950 light:via-violet-700 light:to-sky-600 bg-clip-text text-transparent drop-shadow-[0_6px_24px_rgba(5,8,22,0.75)] light:drop-shadow-none">
                    HIMASHA
                  </p>
                </div>

                {/* Tagline */}
                <p className="text-sm sm:text-base font-medium text-slate-200 light:text-slate-700 max-w-sm mx-auto md:mx-0">
                  {PROFILE.tagline}
                </p>

                {/* Subtle Animated Specialization */}
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 light:bg-violet-600" />
                  <span className="font-mono text-xs text-cyan-300 light:text-violet-700 font-medium">
                    {typedRole}
                  </span>
                  {!shouldReduceMotion && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.85, repeat: Infinity }}
                      className="inline-block h-3.5 w-[2px] bg-violet-400 light:bg-violet-600"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Action Buttons */}
                <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                  <MagneticWrapper>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate('projects')}
                      className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_26px_rgba(139,92,246,0.45)] hover:shadow-[0_0_34px_rgba(56,189,248,0.5)] transition-all cursor-pointer"
                    >
                      <span>Explore My Work</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                  </MagneticWrapper>

                  <MagneticWrapper>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-2 rounded-full border border-violet-400/45 light:border-violet-300 bg-[#0B1026]/85 light:bg-white/95 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white light:text-slate-900 backdrop-blur-md hover:border-cyan-400/70 light:hover:border-violet-500 hover:bg-violet-500/15 light:hover:bg-violet-50 transition-all cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5 text-violet-300 light:text-violet-600" />
                      <span>Let&apos;s Connect</span>
                    </motion.button>
                  </MagneticWrapper>

                  <MagneticWrapper>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onOpenCv}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 light:border-slate-200 bg-[#050816]/75 light:bg-white/90 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 light:text-slate-700 backdrop-blur-md hover:border-violet-400/50 hover:text-white light:hover:text-slate-950 transition-all cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5 text-violet-300 light:text-violet-600" />
                      <span>CV</span>
                    </motion.button>
                  </MagneticWrapper>
                </div>
              </motion.div>

              {/* Center Spacer on Desktop so Portrait Face/Body Stays Clear */}
              <div className="hidden md:block md:col-span-2" aria-hidden="true" />

              {/* RIGHT SIDE: Single Semantic H1 "SOFTWARE ENGINEER" + Social Links */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="md:col-span-5 text-center md:text-right space-y-4"
              >
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] xl:text-[3.6rem] font-extrabold uppercase tracking-tight leading-[0.98]">
                  <span className="sr-only">{PROFILE.fullName} &mdash; </span>
                  <span className="block text-white light:text-slate-900 drop-shadow-[0_6px_24px_rgba(5,8,22,0.8)] light:drop-shadow-none">
                    SOFTWARE
                  </span>
                  <span className="block bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-300 light:from-violet-700 light:via-purple-600 light:to-sky-600 bg-clip-text text-transparent drop-shadow-[0_6px_24px_rgba(5,8,22,0.7)] light:drop-shadow-none">
                    ENGINEER
                  </span>
                </h1>

                {/* Crawlable Social Media Links */}
                <div className="flex items-center justify-center md:justify-end gap-2.5">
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
                            whileHover={{ y: -2, scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label={accessibleLabel}
                            title={accessibleLabel}
                            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 light:border-slate-200 bg-[#0B1026]/85 light:bg-white/95 text-slate-200 light:text-slate-700 backdrop-blur-md hover:border-cyan-400/70 light:hover:border-violet-500 hover:text-white light:hover:text-violet-700 hover:shadow-[0_0_18px_rgba(139,92,246,0.45)] light:shadow-sm transition-all cursor-pointer"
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
                            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 light:border-slate-200 bg-[#0B1026]/85 light:bg-white/95 text-slate-200 light:text-slate-700 backdrop-blur-md hover:border-cyan-400/70 light:hover:border-violet-500 hover:text-white light:hover:text-violet-700 transition-all cursor-pointer"
                          >
                            {renderSocialIcon(social.id)}
                          </motion.button>
                        )}
                      </MagneticWrapper>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Lead-In: RECENT PROJECTS cue right beneath hero composition */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.55 }}
          className="mt-8 sm:mt-10 flex justify-center"
        >
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="group inline-flex flex-col items-center gap-2 text-slate-400 light:text-slate-600 hover:text-white light:hover:text-violet-700 transition-colors cursor-pointer"
            aria-label="Scroll to Recent Projects"
          >
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-violet-300/90 light:text-violet-700 group-hover:text-cyan-300 light:group-hover:text-violet-900 transition-colors">
              RECENT PROJECTS
            </span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-violet-500/35 light:border-violet-300 bg-[#0B1026]/60 light:bg-white/90"
            >
              <ChevronDown className="h-3.5 w-3.5 text-violet-300 light:text-violet-600" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
