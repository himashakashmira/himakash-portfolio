import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaJava } from 'react-icons/fa';
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiAndroid,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiSupabase,
  SiGit,
  SiGithub,
  SiFigma,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { Globe, Palette, Smartphone, Sparkles } from 'lucide-react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  SkillCategoryId,
  SkillItem,
  SkillOrbSize,
} from '../data/skills';
import { useTheme } from '../context/ThemeContext';
import { SectionHeading } from './ui/SectionHeading';

function getThemeSafeIconColor(iconKey: string, defaultColor: string, isLight: boolean): string {
  if (!isLight) return defaultColor;
  switch (iconKey) {
    case 'express':
      return '#1E293B';
    case 'github':
      return '#0F172A';
    case 'javascript':
      return '#CA8A04';
    case 'firebase':
      return '#D97706';
    case 'react':
    case 'reactnative':
    case 'tailwind':
      return '#0284C7';
    case 'android':
    case 'supabase':
      return '#059669';
    case 'uiux':
      return '#7C3AED';
    default:
      return defaultColor;
  }
}

function SkillLogo({
  iconKey,
  color,
  sizeClass,
}: {
  iconKey: string;
  color: string;
  sizeClass: string;
}) {
  const props = {
    className: `${sizeClass} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`,
    style: { color },
  };

  switch (iconKey) {
    case 'html':
      return <SiHtml5 {...props} />;
    case 'css':
      return <SiCss {...props} />;
    case 'javascript':
      return <SiJavascript {...props} />;
    case 'typescript':
      return <SiTypescript {...props} />;
    case 'react':
    case 'reactnative':
      return <SiReact {...props} />;
    case 'tailwind':
      return <SiTailwindcss {...props} />;
    case 'java':
      return <FaJava {...props} />;
    case 'python':
      return <SiPython {...props} />;
    case 'nodejs':
      return <SiNodedotjs {...props} />;
    case 'express':
      return <SiExpress {...props} />;
    case 'rest':
      return <Globe {...props} />;
    case 'android':
      return <SiAndroid {...props} />;
    case 'mysql':
      return <SiMysql {...props} />;
    case 'mongodb':
      return <SiMongodb {...props} />;
    case 'firebase':
      return <SiFirebase {...props} />;
    case 'supabase':
      return <SiSupabase {...props} />;
    case 'git':
      return <SiGit {...props} />;
    case 'github':
      return <SiGithub {...props} />;
    case 'vscode':
      return <VscVscode {...props} />;
    case 'figma':
      return <SiFigma {...props} />;
    case 'uiux':
      return <Palette {...props} />;
    case 'responsive':
      return <Smartphone {...props} />;
    default:
      return <Globe {...props} />;
  }
}

const ORB_CONTAINER_CLASSES: Record<SkillOrbSize, string> = {
  lg: 'h-20 w-20 sm:h-24 sm:w-24 rounded-full',
  md: 'h-16 w-16 sm:h-20 sm:w-20 rounded-[1.6rem]',
  sm: 'h-14 w-14 sm:h-16 sm:w-16 rounded-2xl',
};

const ORB_ICON_CLASSES: Record<SkillOrbSize, string> = {
  lg: 'h-9 w-9 sm:h-11 sm:w-11',
  md: 'h-7 w-7 sm:h-9 sm:w-9',
  sm: 'h-6 w-6 sm:h-7 sm:w-7',
};

interface InteractiveTechOrbProps {
  skill: SkillItem;
  index: number;
  isSelected: boolean;
  onSelect: (skill: SkillItem) => void;
  compact?: boolean;
}

function InteractiveTechOrb({
  skill,
  index,
  isSelected,
  onSelect,
  compact = false,
}: InteractiveTechOrbProps) {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();
  const [isHovered, setIsHovered] = useState(false);

  const iconColor = getThemeSafeIconColor(skill.iconKey, skill.accentColor, isLight);
  const showTooltip = isHovered || isSelected;

  const orbBox = compact
    ? 'h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem] rounded-full'
    : ORB_CONTAINER_CLASSES[skill.size];
  const iconSize = compact ? 'h-7 w-7 sm:h-8 sm:w-8' : ORB_ICON_CLASSES[skill.size];

  return (
    <motion.div
      initial={compact ? undefined : { opacity: 0, scale: 0.85, y: 14 }}
      whileInView={compact ? undefined : { opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.35) }}
      className="relative inline-flex items-center justify-center shrink-0"
    >
      {/* Floating Tooltip (Never clipped thanks to overflow-x: clip + generous padding) */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            role="tooltip"
            className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 z-50 whitespace-nowrap rounded-full border border-violet-400/50 light:border-violet-300 bg-[#070B1E]/95 light:bg-slate-900 px-3 py-1 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(2,6,23,0.8),0_0_16px_rgba(139,92,246,0.35)] light:shadow-lg"
          >
            <span>{skill.name}</span>
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 border-r border-b border-violet-400/50 light:border-violet-300 bg-[#070B1E] light:bg-slate-900"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gentle Floating Icon Orb Button (Hover on desktop, Tap on mobile, Keyboard focusable) */}
      <motion.button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(skill);
        }}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') setIsHovered(true);
        }}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        animate={
          shouldReduceMotion || compact
            ? undefined
            : { y: [-3.5, 3.5, -3.5] }
        }
        transition={
          shouldReduceMotion || compact
            ? undefined
            : {
                duration: 3.8 + (index % 4) * 0.45,
                delay: (index % 5) * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.14, y: -4 }}
        whileTap={{ scale: 0.94 }}
        aria-label={skill.name}
        aria-pressed={isSelected}
        className={`group relative flex items-center justify-center border backdrop-blur-xl transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${orbBox} ${
          isSelected
            ? 'border-violet-400 light:border-violet-600 bg-[#12193B]/95 light:bg-violet-50 shadow-[0_0_28px_rgba(139,92,246,0.5)] light:shadow-[0_10px_25px_rgba(124,58,237,0.25)]'
            : 'border-white/12 light:border-slate-200/90 bg-[#0B1026]/80 light:bg-white/95 hover:border-violet-400/70 light:hover:border-violet-400 shadow-[0_14px_30px_-10px_rgba(2,6,23,0.8)] light:shadow-[0_10px_25px_-10px_rgba(15,23,42,0.12)]'
        }`}
      >
        {/* Subtle Brand-Color Radial Glow on Hover/Selected */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-1 rounded-full blur-md transition-opacity duration-300 ${
            showTooltip ? 'opacity-30 light:opacity-20' : 'opacity-0'
          }`}
          style={{ backgroundColor: iconColor }}
        />

        <span className="relative z-10 flex items-center justify-center">
          <SkillLogo iconKey={skill.iconKey} color={iconColor} sizeClass={iconSize} />
        </span>
      </motion.button>
    </motion.div>
  );
}

export function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');
  const [mobileCategory, setMobileCategory] = useState<Exclude<SkillCategoryId, 'all'>>('frontend');
  const [mobileDirection, setMobileDirection] = useState<number>(1);
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mobileTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  // Dismiss tapped tooltip when tapping outside on mobile/desktop
  useEffect(() => {
    const handleOutsideClick = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveSkill(null);
      }
    };
    document.addEventListener('pointerdown', handleOutsideClick);
    return () => document.removeEventListener('pointerdown', handleOutsideClick);
  }, []);

  const handleSelectSkill = (skill: SkillItem) => {
    setActiveSkill((prev) => (prev?.name === skill.name ? null : skill));
  };

  const handleSelectMobileCategory = (nextCat: Exclude<SkillCategoryId, 'all'>) => {
    if (nextCat === mobileCategory) return;
    const prevIdx = SKILL_CATEGORIES.findIndex((c) => c.id === mobileCategory);
    const nextIdx = SKILL_CATEGORIES.findIndex((c) => c.id === nextCat);
    setMobileDirection(nextIdx >= prevIdx ? 1 : -1);
    setMobileCategory(nextCat);
    mobileTabRefs.current[nextCat]?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  const handleMobileTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    swipeStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleMobileTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - swipeStartRef.current.x;
    const dy = e.changedTouches[0].clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    // Require clear horizontal intent so vertical scrolling stays untouched
    if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy) * 1.35) return;

    const currentIdx = SKILL_CATEGORIES.findIndex((c) => c.id === mobileCategory);
    if (dx < 0 && currentIdx < SKILL_CATEGORIES.length - 1) {
      handleSelectMobileCategory(SKILL_CATEGORIES[currentIdx + 1].id);
    } else if (dx > 0 && currentIdx > 0) {
      handleSelectMobileCategory(SKILL_CATEGORIES[currentIdx - 1].id);
    }
  };

  const mobileCategoryMeta =
    SKILL_CATEGORIES.find((cat) => cat.id === mobileCategory) ?? SKILL_CATEGORIES[0];
  const mobileCategorySkills = SKILLS.filter((s) => s.category === mobileCategory);

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const marqueeRowOne = SKILLS.filter(
    (s) => s.category === 'frontend' || s.category === 'mobile'
  );
  const marqueeRowTwo = SKILLS.filter(
    (s) => s.category === 'backend' || s.category === 'database' || s.category === 'tools_design'
  );

  return (
    <section id="skills" className="relative z-10 overflow-x-clip py-14 sm:py-16 md:py-24 lg:py-28">
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ============================================================
            DEDICATED COMPACT MOBILE EXPERIENCE (320px - 767px)
           ============================================================ */}
        <div className="md:hidden">
          <div className="text-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 light:border-violet-300/80 bg-violet-500/10 light:bg-violet-50 px-3 py-1 text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-violet-300 light:text-violet-700 mb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 light:bg-violet-600" />
              Technical Stack
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white light:text-slate-900">
              Technical{' '}
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-300 light:from-violet-700 light:to-sky-600 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <p className="mt-1.5 text-xs text-slate-400 light:text-slate-600">
              Swipe categories to explore my stack
            </p>
          </div>

          {/* Horizontal Swipeable Category Selector */}
          <div
            role="tablist"
            aria-label="Mobile skill categories"
            className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-2 snap-x snap-mandatory touch-pan-x"
          >
            {SKILL_CATEGORIES.map((cat) => {
              const isActive = mobileCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    mobileTabRefs.current[cat.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectMobileCategory(cat.id)}
                  className={`relative shrink-0 snap-start whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'border border-white/12 light:border-slate-200 bg-[#0B1026]/75 light:bg-white/95 text-slate-300 light:text-slate-700'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobileSkillTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 shadow-[0_0_18px_rgba(139,92,246,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{cat.mobileLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Category Subtle Indicator */}
          <div className="mt-2 mb-5 flex items-center justify-between px-1 text-[11px] font-mono text-violet-300/90 light:text-violet-700">
            <span className="truncate">{mobileCategoryMeta.mobileLabel}</span>
            <span className="shrink-0 text-slate-400 light:text-slate-500">
              {mobileCategorySkills.length}{' '}
              {mobileCategorySkills.length === 1 ? 'skill' : 'skills'}
            </span>
          </div>

          {/* Compact 3-Column Icon Grid with Swipe Gesture */}
          <div
            onTouchStart={handleMobileTouchStart}
            onTouchEnd={handleMobileTouchEnd}
            className="min-h-[210px] rounded-2xl border border-violet-500/20 light:border-violet-200/80 bg-[#0B1026]/55 light:bg-white/80 px-3 py-5 backdrop-blur-xl shadow-[0_14px_34px_-16px_rgba(2,6,23,0.75)] light:shadow-[0_12px_28px_-14px_rgba(15,23,42,0.08)]"
          >
            <AnimatePresence mode="wait" custom={mobileDirection}>
              <motion.div
                key={mobileCategory}
                custom={mobileDirection}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: mobileDirection * 18 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: mobileDirection * -18 }
                }
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-x-2 gap-y-5"
              >
                {mobileCategorySkills.map((skill, idx) => {
                  const iconColor = getThemeSafeIconColor(
                    skill.iconKey,
                    skill.accentColor,
                    isLight
                  );
                  return (
                    <motion.div
                      key={skill.name}
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.86, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: shouldReduceMotion ? 0 : idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                      className="group flex flex-col items-center text-center"
                    >
                      <div className="relative flex h-14 w-14 min-[375px]:h-[3.75rem] min-[375px]:w-[3.75rem] items-center justify-center rounded-2xl border border-white/14 light:border-slate-200 bg-[#050816]/85 light:bg-white shadow-[0_10px_22px_-8px_rgba(2,6,23,0.85)] light:shadow-[0_8px_18px_-8px_rgba(15,23,42,0.1)] transition-transform duration-200 group-active:border-violet-400/70">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-1.5 rounded-xl opacity-20 blur-md"
                          style={{ backgroundColor: iconColor }}
                        />
                        <span className="relative z-10">
                          <SkillLogo
                            iconKey={skill.iconKey}
                            color={iconColor}
                            sizeClass="h-7 w-7 min-[375px]:h-8 min-[375px]:w-8"
                          />
                        </span>
                      </div>
                      <span className="mt-2 text-[11px] min-[375px]:text-xs font-medium leading-tight text-slate-200 light:text-slate-800 max-w-[96px]">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ============================================================
            PRESERVED TABLET & DESKTOP EXPERIENCE (768px+)
           ============================================================ */}
        <div className="hidden md:block">
          <SectionHeading
            eyebrow="Technical Stack"
            title="My"
            highlight="Skills"
            description="Explore the technologies I engineer with — hover or tap any icon to inspect each tool."
          />

        {/* Dual Seamless Infinite Horizontal Marquees (shown in All view when motion is allowed) */}
        {selectedCategory === 'all' && !shouldReduceMotion && (
          <div className="mb-12 space-y-2">
            {/* Marquee Track 1 (Frontend & Mobile → Left) */}
            <div
              className="marquee-group relative overflow-x-clip overflow-y-visible pt-12 pb-3"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              }}
            >
              <div className="marquee-track marquee-track-left flex w-max items-center gap-6 sm:gap-8">
                {[...marqueeRowOne, ...marqueeRowOne].map((skill, idx) => (
                  <InteractiveTechOrb
                    key={`m1-${skill.name}-${idx}`}
                    skill={skill}
                    index={idx}
                    compact
                    isSelected={activeSkill?.name === skill.name}
                    onSelect={handleSelectSkill}
                  />
                ))}
              </div>
            </div>

            {/* Marquee Track 2 (Backend, Databases & Tools → Right) */}
            <div
              className="marquee-group relative overflow-x-clip overflow-y-visible pt-12 pb-4"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              }}
            >
              <div className="marquee-track marquee-track-right flex w-max items-center gap-6 sm:gap-8">
                {[...marqueeRowTwo, ...marqueeRowTwo].map((skill, idx) => (
                  <InteractiveTechOrb
                    key={`m2-${skill.name}-${idx}`}
                    skill={skill}
                    index={idx}
                    compact
                    isSelected={activeSkill?.name === skill.name}
                    onSelect={handleSelectSkill}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-6 flex flex-wrap items-center justify-center gap-2"
        >
          {[{ id: 'all' as const, shortLabel: 'All Technologies' }, ...SKILL_CATEGORIES].map(
            (cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setActiveSkill(null);
                  }}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-950 border border-white/10 light:border-slate-200 bg-[#0B1026]/60 light:bg-white/90'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{cat.shortLabel}</span>
                </button>
              );
            }
          )}
        </div>

        {/* Active Mobile/Desktop Selection Readout Pill */}
        <div className="mb-10 flex min-h-[2.5rem] items-center justify-center">
          <AnimatePresence mode="wait">
            {activeSkill ? (
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-violet-400/45 light:border-violet-300 bg-[#0B1026]/90 light:bg-white px-4 py-1.5 backdrop-blur-md shadow-[0_0_20px_rgba(139,92,246,0.25)] light:shadow-md"
              >
                <SkillLogo
                  iconKey={activeSkill.iconKey}
                  color={getThemeSafeIconColor(
                    activeSkill.iconKey,
                    activeSkill.accentColor,
                    isLight
                  )}
                  sizeClass="h-4 w-4"
                />
                <span className="text-xs sm:text-sm font-semibold text-white light:text-slate-900">
                  {activeSkill.name}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  className="ml-1 text-[11px] font-mono text-slate-400 light:text-slate-500 hover:text-white light:hover:text-slate-900 cursor-pointer"
                  aria-label="Clear selected skill"
                >
                  &times;
                </button>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-slate-400 light:text-slate-500"
              >
                <Sparkles className="h-3.5 w-3.5 text-violet-400 light:text-violet-600" />
                <span>Hover on desktop or tap any icon to inspect technology</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Un-boxed Interactive Constellation of Varied-Size Technology Orbs */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="space-y-12"
          >
            {visibleCategories.map((category) => {
              const categorySkills = SKILLS.filter((s) => s.category === category.id);

              return (
                <div key={category.id} className="space-y-6">
                  {/* Minimal Editorial Category Header */}
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1 border-b border-white/[0.08] light:border-slate-200 pb-3">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white light:text-slate-900 flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-violet-400 light:bg-violet-600 shadow-[0_0_8px_#A855F7]" />
                      <span>{category.label}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600">
                      {category.description}
                    </p>
                  </div>

                  {/* Open Floating Orb Cluster (No rectangular boxes) */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-5 sm:gap-7 pt-8 pb-2">
                    {categorySkills.map((skill, idx) => (
                      <InteractiveTechOrb
                        key={skill.name}
                        skill={skill}
                        index={idx}
                        isSelected={activeSkill?.name === skill.name}
                        onSelect={handleSelectSkill}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
