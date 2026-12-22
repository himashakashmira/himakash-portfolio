import { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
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
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiSupabase,
  SiGit,
  SiGithub,
  SiDocker,
  SiFigma,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { Globe, Palette, Smartphone, Puzzle, Blocks, PenTool, Image, Film } from 'lucide-react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  SkillCategoryId,
  SkillItem,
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
      return '#0284C7';
    default:
      return defaultColor;
  }
}

function SkillIcon({ iconKey, color }: { iconKey: string; color: string }) {
  const props = {
    className:
      'h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6',
    style: { color },
  };

  switch (iconKey) {
    case 'java':
      return <FaJava {...props} />;
    case 'javascript':
      return <SiJavascript {...props} />;
    case 'typescript':
      return <SiTypescript {...props} />;
    case 'python':
      return <SiPython {...props} />;
    case 'react':
    case 'reactnative':
      return <SiReact {...props} />;
    case 'html5':
      return <SiHtml5 {...props} />;
    case 'css3':
      return <SiCss {...props} />;
    case 'tailwind':
      return <SiTailwindcss {...props} />;
    case 'nodejs':
      return <SiNodedotjs {...props} />;
    case 'express':
      return <SiExpress {...props} />;
    case 'rest':
      return <Globe {...props} />;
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
    case 'docker':
      return <SiDocker {...props} />;
    case 'uiux':
      return <Palette {...props} />;
    case 'figma':
      return <SiFigma {...props} />;
    case 'graphic':
      return <PenTool {...props} />;
    case 'imageedit':
      return <Image {...props} />;
    case 'videoedit':
      return <Film {...props} />;
    case 'responsive':
      return <Smartphone {...props} />;
    case 'problem':
      return <Puzzle {...props} />;
    case 'oop':
      return <Blocks {...props} />;
    default:
      return <Blocks {...props} />;
  }
}

function SkillCard({ skill, index }: { skill: SkillItem; index: number }) {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();
  const iconColor = getThemeSafeIconColor(skill.iconKey, skill.accentColor, isLight);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.35) }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-2xl p-[1px] will-change-transform"
    >
      {/* Animated Glowing Gradient Border */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/45 via-purple-500/20 to-sky-400/40 opacity-25 group-hover:opacity-95 transition-opacity duration-300"
      />

      <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-[#0B1026]/90 light:bg-white/95 backdrop-blur-xl p-4 sm:p-5 flex items-center gap-4 shadow-[0_14px_32px_-12px_rgba(2,6,23,0.85)] light:shadow-[0_12px_28px_-14px_rgba(15,23,42,0.12)]">
        {/* Accent Glow Spot */}
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-0 group-hover:opacity-30 light:group-hover:opacity-20 blur-xl transition-opacity duration-300"
          style={{ backgroundColor: iconColor }}
        />

        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 light:border-slate-200 bg-[#050816]/85 light:bg-slate-50 shadow-inner group-hover:border-violet-400/50 transition-colors">
          <SkillIcon iconKey={skill.iconKey} color={iconColor} />
        </div>

        <div className="relative z-10 min-w-0">
          <h4 className="font-display text-sm sm:text-base font-semibold text-white light:text-slate-900 group-hover:text-violet-200 light:group-hover:text-violet-700 transition-colors leading-snug">
            {skill.name}
          </h4>
        </div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="My"
          highlight="Skills"
          description="Languages, frameworks, databases, tools, and UI/UX practices I use to design and engineer modern software."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
        >
          {[{ id: 'all' as const, label: 'All Skills' }, ...SKILL_CATEGORIES].map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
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
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Categorized Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="space-y-10"
          >
            {visibleCategories.map((category) => {
              const categorySkills = SKILLS.filter((s) => s.category === category.id);
              return (
                <div key={category.id} className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-white/[0.07] light:border-slate-200 pb-3">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white light:text-slate-900 flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-violet-400 light:bg-violet-600 shadow-[0_0_8px_#A855F7]" />
                      <span>{category.label}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600">{category.description}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                    {categorySkills.map((skill, idx) => (
                      <SkillCard key={skill.name} skill={skill} index={idx} />
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
