import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ExternalLink,
  X,
  Layers,
  CheckCircle2,
  Info,
  ArrowUpRight,
  TrendingUp,
  Crown,
  Gem,
  Calculator,
  ShoppingBag,
  UserCheck,
  PackageCheck,
  Wrench,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import {
  SiReact,
  SiMongodb,
  SiSupabase,
  SiNodedotjs,
  SiFirebase,
} from 'react-icons/si';
import rentlankaReal from '../assets/rentlanka-real.jpg';
import rentlankaListing from '../assets/rentlanka-listing.jpg';
import rentlankaMobile from '../assets/rentlanka-mobile.jpg';
import aurumReal from '../assets/aurum-real.jpg';
import rasaDealScreen1 from '../assets/rasadeal-screen-1.jpg';
import rasaDealScreen2 from '../assets/rasadeal-screen-2.jpg';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';
import { ProjectDeviceShowcase } from './projects/ProjectDeviceShowcase';
import { MagneticWrapper } from './ui/MagneticWrapper';

const CATEGORIES = ['All', 'Full-Stack', 'Luxury Web', 'Mobile'] as const;
type ProjectFilter = (typeof CATEGORIES)[number];

interface ProjectsProps {
  onPlaceholderLink: (label: string, detail: string) => void;
}

function TechBadgeIcon({ tech }: { tech: string }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (tech) {
    case 'React':
    case 'React Native':
      return <SiReact className={cls} style={{ color: '#61DAFB' }} />;
    case 'MongoDB':
      return <SiMongodb className={cls} style={{ color: '#47A248' }} />;
    case 'Supabase':
      return <SiSupabase className={cls} style={{ color: '#3ECF8E' }} />;
    case 'Node.js':
      return <SiNodedotjs className={cls} style={{ color: '#5FA04E' }} />;
    case 'Firebase':
      return <SiFirebase className={cls} style={{ color: '#FFCA28' }} />;
    default:
      return <Layers className={cls} style={{ color: '#C084FC' }} />;
  }
}

function FeatureIcon({ iconKey }: { iconKey: string }) {
  const cls = 'h-3.5 w-3.5 shrink-0 text-[#E5C16C] light:text-[#A4751A]';
  switch (iconKey) {
    case 'goldrate':
      return <TrendingUp className={cls} />;
    case 'heritage':
      return <Crown className={cls} />;
    case 'imitation':
      return <Gem className={cls} />;
    case 'calculator':
      return <Calculator className={cls} />;
    case 'ordering':
      return <ShoppingBag className={cls} />;
    case 'auth':
      return <UserCheck className={cls} />;
    case 'tracking':
      return <PackageCheck className={cls} />;
    case 'repairs':
      return <Wrench className={cls} />;
    default:
      return <Crown className={cls} />;
  }
}

const THEME_CLASSES: Record<
  ProjectItem['theme'],
  {
    borderGlow: string;
    cardSurface: string;
    spotlightRgba: string;
    categoryText: string;
    titleHover: string;
    badgeHover: string;
    primaryBtn: string;
  }
> = {
  emerald: {
    borderGlow: 'from-emerald-400/60 via-violet-500/50 to-purple-500/60',
    cardSurface:
      'bg-[#0B1026]/92 light:bg-white/95 group-hover:shadow-[0_28px_70px_-15px_rgba(139,92,246,0.32)] light:shadow-[0_18px_40px_-15px_rgba(15,23,42,0.1)] light:group-hover:shadow-[0_24px_55px_-14px_rgba(124,58,237,0.2)]',
    spotlightRgba: 'rgba(16, 185, 129, 0.14)',
    categoryText: 'text-violet-300/90 light:text-violet-700',
    titleHover: 'group-hover:text-violet-100 light:group-hover:text-violet-800',
    badgeHover:
      'group-hover:border-emerald-400/40 group-hover:bg-emerald-500/15 light:group-hover:border-emerald-500/40 light:group-hover:bg-emerald-50',
    primaryBtn:
      'from-violet-600 via-purple-600 to-emerald-500 text-white shadow-[0_0_24px_rgba(16,185,129,0.28)] hover:shadow-[0_0_32px_rgba(139,92,246,0.5)]',
  },
  gold: {
    borderGlow: 'from-[#F3DFA2]/80 via-[#C89D3C]/65 to-[#E5C16C]/75',
    cardSurface:
      'bg-[#0B0B12]/95 light:bg-[#FFFDF7]/98 group-hover:shadow-[0_28px_75px_-15px_rgba(212,175,55,0.28)] light:shadow-[0_18px_40px_-15px_rgba(180,136,48,0.16)] light:group-hover:shadow-[0_24px_55px_-14px_rgba(200,157,60,0.26)]',
    spotlightRgba: 'rgba(212, 175, 55, 0.16)',
    categoryText: 'text-[#E5C16C] light:text-[#9A6F18]',
    titleHover: 'group-hover:text-[#F6E9CE] light:group-hover:text-[#78530E]',
    badgeHover: 'group-hover:border-[#E5C16C]/50 group-hover:bg-[#D4AF37]/15',
    primaryBtn:
      'from-[#C89D3C] via-[#E5C16C] to-[#B88B32] text-[#09080B] font-bold shadow-[0_0_24px_rgba(212,175,55,0.28)] hover:shadow-[0_0_34px_rgba(229,193,108,0.45)]',
  },
  violet: {
    borderGlow: 'from-purple-500/65 via-pink-500/50 to-violet-500/60',
    cardSurface:
      'bg-[#0B1026]/92 light:bg-white/95 group-hover:shadow-[0_28px_70px_-15px_rgba(139,92,246,0.32)] light:shadow-[0_18px_40px_-15px_rgba(15,23,42,0.1)] light:group-hover:shadow-[0_24px_55px_-14px_rgba(124,58,237,0.2)]',
    spotlightRgba: 'rgba(168, 85, 247, 0.16)',
    categoryText: 'text-violet-300/90 light:text-violet-700',
    titleHover: 'group-hover:text-violet-100 light:group-hover:text-violet-800',
    badgeHover:
      'group-hover:border-purple-400/45 group-hover:bg-purple-500/15 light:group-hover:border-purple-400/50 light:group-hover:bg-purple-50',
    primaryBtn:
      'from-violet-600 via-purple-600 to-fuchsia-600 text-white shadow-[0_0_24px_rgba(168,85,247,0.3)] hover:shadow-[0_0_32px_rgba(168,85,247,0.55)]',
  },
};

function ProjectCard({
  project,
  index,
  onSelect,
  onPlaceholderLink,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
  onPlaceholderLink: (label: string, detail: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const theme = THEME_CLASSES[project.theme];

  // 3D Tilt Motion Values
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const springX = useSpring(normX, { stiffness: 170, damping: 22 });
  const springY = useSpring(normY, { stiffness: 170, damping: 22 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5.5, 5.5]);

  // Glowing Cursor Spotlight inside card
  const mousePxX = useMotionValue(180);
  const mousePxY = useMotionValue(140);
  const spotlightBackground = useMotionTemplate`radial-gradient(380px circle at ${mousePxX}px ${mousePxY}px, ${theme.spotlightRgba}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    normX.set(relX / rect.width - 0.5);
    normY.set(relY / rect.height - 0.5);
    mousePxX.set(relX);
    mousePxY.set(relY);
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  const handleGithubClick = () => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else {
      onPlaceholderLink(
        `${project.shortTitle} Repository (Placeholder)`,
        `Set githubUrl for "${project.shortTitle}" in src/data/portfolio.ts when your repository link is ready.`
      );
    }
  };

  const isGold = project.theme === 'gold';

  return (
    <motion.article
      layout
      data-cursor="project-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={shouldReduceMotion ? undefined : { y: -8 }}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative h-full rounded-3xl p-[1px] will-change-transform"
    >
      {/* Animated Glowing Gradient Border */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${theme.borderGlow} opacity-35 group-hover:opacity-100 blur-[0.5px] transition-opacity duration-500`}
      />

      {/* Card Inner Glass Container */}
      <div
        className={`relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] backdrop-blur-xl shadow-[0_22px_50px_-15px_rgba(2,6,23,0.85)] transition-shadow duration-500 ${theme.cardSurface}`}
      >
        {/* Cursor-Following Glow Layer */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBackground }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}

        {/* Bespoke Device Mockup Showcase Stage */}
        <ProjectDeviceShowcase
          project={project}
          onInspectDetails={() => onSelect(project)}
        />

        {/* Card Content Body */}
        <div className="relative z-20 flex flex-1 flex-col p-6">
          {/* Category + Status Meta */}
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.18em] font-medium ${theme.categoryText}`}
            >
              {project.category}
            </span>
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300 light:text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 light:bg-emerald-500 animate-pulse" />
                Live Deployed
              </span>
            )}
            {isGold && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E5C16C] light:text-[#9A6F18]">
                <Crown className="h-3 w-3" />
                Luxury Atelier
              </span>
            )}
          </div>

          <h3
            className={`font-display text-lg sm:text-[1.2rem] font-bold text-white light:text-slate-900 transition-colors leading-snug min-h-[3.25rem] ${theme.titleHover}`}
          >
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm text-slate-300 light:text-slate-600 leading-relaxed flex-1">
            {project.description}
          </p>

          {/* Luxury Mini Feature Cards (for AURUM JEWELS) */}
          {project.features && project.features.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-1.5">
              {project.features.map((feat) => (
                <div
                  key={feat.title}
                  className="flex items-center gap-1.5 rounded-xl border border-[#E5C16C]/25 light:border-[#C89D3C]/35 bg-[#15121B]/85 light:bg-[#FAF4E4] px-2.5 py-1.5 text-[10.5px] font-medium text-[#F6E9CE] light:text-[#3E2F10] group-hover:border-[#E5C16C]/50 group-hover:bg-[#D4AF37]/10 light:group-hover:bg-[#F3E7C9] transition-colors"
                >
                  <FeatureIcon iconKey={feat.iconKey} />
                  <span className="truncate">{feat.title}</span>
                </div>
              ))}
            </div>
          )}

          {/* Technology Stack Badges (when provided) */}
          {project.technologies.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className={`inline-flex items-center gap-1.5 rounded-full border border-violet-500/25 light:border-slate-200 bg-[#050816]/70 light:bg-slate-100/90 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-200 light:text-slate-800 transition-all duration-300 ${theme.badgeHover}`}
                >
                  <TechBadgeIcon tech={tech} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 pt-4 border-t border-white/[0.08] light:border-slate-200/80 flex items-center gap-3">
            <div className="flex-1">
              <MagneticWrapper strength={0.16} className="w-full">
                {project.liveUrl ? (
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${theme.primaryBtn} px-4 py-2.5 text-sm font-semibold transition-all`}
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.a>
                ) : (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelect(project)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${theme.primaryBtn} px-4 py-2.5 text-sm transition-all cursor-pointer`}
                  >
                    <span>View Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </motion.button>
                )}
              </MagneticWrapper>
            </div>

            <MagneticWrapper strength={0.18}>
              {project.githubUrl ? (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 light:border-slate-200 bg-white/[0.04] light:bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-200 light:text-slate-700 hover:border-violet-400/60 hover:bg-violet-500/15 light:hover:bg-violet-50 hover:text-white light:hover:text-violet-800 transition-all"
                  aria-label={`GitHub repository for ${project.shortTitle}`}
                >
                  <FaGithub className="h-4 w-4" />
                  <span>GitHub</span>
                </motion.a>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleGithubClick}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all cursor-pointer ${
                    isGold
                      ? 'border-[#E5C16C]/30 light:border-[#C89D3C]/45 bg-[#15121B]/80 light:bg-[#FAF4E4] text-[#F3DFA2] light:text-[#6A4A10] hover:border-[#E5C16C]/70 hover:bg-[#D4AF37]/15'
                      : 'border-white/15 light:border-slate-200 bg-white/[0.04] light:bg-slate-100 text-slate-200 light:text-slate-700 hover:border-violet-400/50 hover:bg-violet-500/15 light:hover:bg-violet-50 hover:text-white light:hover:text-violet-800'
                  }`}
                  aria-label={`GitHub repository for ${project.shortTitle} (not yet linked)`}
                  title="Repository link placeholder"
                >
                  <FaGithub className="h-4 w-4" />
                  <span>GitHub</span>
                </motion.button>
              )}
            </MagneticWrapper>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects({ onPlaceholderLink }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24 lg:py-28">
      {/* Subtle decorative floating background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-72 w-[75%] max-w-4xl rounded-full bg-violet-600/10 light:bg-violet-400/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="My"
          highlight="Projects"
          description="Selected full-stack, luxury web, and mobile application showcases crafted with precision and clean engineering."
        />

        {/* Project Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = filter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(category)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-950 border border-white/10 light:border-slate-200 bg-[#0B1026]/60 light:bg-white/90'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
                onPlaceholderLink={onPlaceholderLink}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030510]/85 light:bg-slate-900/50 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`glass-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border ${
                selectedProject.theme === 'gold'
                  ? 'border-[#E5C16C]/45 bg-[#0B0B12]/95 light:bg-[#FFFDF7]/98'
                  : 'border-violet-500/35 light:border-violet-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#050816]/80 text-slate-300 hover:text-white hover:border-violet-400/50 transition-colors cursor-pointer"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-[#050816]">
                {selectedProject.thumbnailKey === 'rentlanka' ? (
                  <div className="relative flex h-full w-full items-center justify-center gap-4 px-5 py-4 bg-gradient-to-br from-[#060A1D] via-[#07191A] to-[#0A1328]">
                    <div className="relative z-10 w-[56%] overflow-hidden rounded-xl border border-emerald-400/35 shadow-2xl">
                      <img
                        src={rentlankaReal}
                        alt="RentLanka equipment and vehicle rental platform desktop homepage"
                        className="w-full aspect-[16/8.2] object-cover object-top"
                      />
                    </div>
                    <div className="relative z-10 w-[26%] overflow-hidden rounded-xl border border-emerald-400/35 shadow-2xl hidden sm:block">
                      <img
                        src={rentlankaListing}
                        alt="RentLanka host item listing portal form"
                        className="w-full aspect-[16/8.2] object-cover object-top"
                      />
                    </div>
                    <div className="relative z-10 h-full max-h-[240px] rounded-[18px] p-[3px] bg-gradient-to-b from-emerald-300/60 to-slate-700/70 shadow-2xl">
                      <div className="h-full aspect-[9/16] overflow-hidden rounded-[15px] bg-white">
                        <img
                          src={rentlankaMobile}
                          alt="RentLanka mobile responsive interface"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                ) : selectedProject.thumbnailKey === 'aurum' ? (
                  <div className="relative flex h-full w-full items-center justify-center p-5 sm:p-6 bg-gradient-to-br from-[#09080D] via-[#15121B] to-[#0B0B12]">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.22),transparent_70%)]" />
                    <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-[#E5C16C]/50 bg-[#151218] shadow-[0_24px_50px_rgba(0,0,0,0.85)]">
                      <div className="flex items-center justify-between border-b border-[#E5C16C]/20 px-3 py-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#E5C16C]/75" />
                          <span className="h-2 w-2 rounded-full bg-[#D9C5A0]/50" />
                          <span className="h-2 w-2 rounded-full bg-white/30" />
                        </div>
                        <span className="font-mono text-[10px] text-[#F3DFA2]">
                          AURUM JEWELS &bull; Luxury Atelier
                        </span>
                        <span className="w-6" />
                      </div>
                      <img
                        src={aurumReal}
                        alt="AURUM JEWELS luxury jewellery website screenshot"
                        className="w-full aspect-[1024/473] object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center gap-6 px-6 py-4 bg-gradient-to-br from-[#060A1D] via-[#120A27] to-[#1D0E2F]">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.28),rgba(236,72,153,0.12)_50%,transparent_75%)]" />
                    <div className="relative z-10 h-full max-h-[260px] rounded-[22px] p-[4px] bg-gradient-to-br from-violet-300/60 via-slate-700/80 to-purple-400/50 shadow-[0_20px_45px_rgba(0,0,0,0.85)]">
                      <div className="h-full aspect-[460/1024] overflow-hidden rounded-[18px] bg-[#0B0F22]">
                        <img
                          src={rasaDealScreen1}
                          alt="Rasa Deal mobile app home screen showing food deals and categories"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                    <div className="relative z-10 h-[92%] max-h-[240px] rounded-[20px] p-[3.5px] bg-gradient-to-br from-slate-400/55 via-slate-700/75 to-pink-400/45 shadow-[0_20px_45px_rgba(0,0,0,0.85)]">
                      <div className="h-full aspect-[9/16] overflow-hidden rounded-[17px] bg-[#0B0F22]">
                        <img
                          src={rasaDealScreen2}
                          alt="Rasa Deal mobile app splash screen"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1026] via-[#0B1026]/20 light:from-transparent light:via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-violet-400/40 bg-[#050816]/85 px-3 py-1 font-mono text-xs text-violet-200">
                    PROJECT {selectedProject.number}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#050816]/85 px-3 py-1 text-xs text-slate-200">
                    {selectedProject.category}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs ${
                      selectedProject.theme === 'gold'
                        ? 'border-[#E5C16C]/45 bg-[#D4AF37]/20 text-[#F6E9CE]'
                        : 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
                    }`}
                  >
                    {selectedProject.previewLabel}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-xl sm:text-2xl font-bold text-white light:text-slate-900"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-300 light:text-slate-600 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Feature Cards inside Modal for AURUM JEWELS */}
                {selectedProject.features && selectedProject.features.length > 0 ? (
                  <div>
                    <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-[#E5C16C] light:text-[#9A6F18] mb-3">
                      <Crown className="h-4 w-4" />
                      <span>Platform Feature Highlights</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProject.features.map((feat) => (
                        <div
                          key={feat.title}
                          className="flex items-center gap-2.5 rounded-xl border border-[#E5C16C]/25 light:border-[#C89D3C]/35 bg-[#15121B]/85 light:bg-[#FAF4E4] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#F6E9CE] light:text-[#3E2F10]"
                        >
                          <FeatureIcon iconKey={feat.iconKey} />
                          <span>{feat.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-violet-300 light:text-violet-700 mb-2.5">
                      <Layers className="h-4 w-4" />
                      <span>Key Focus Areas</span>
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-slate-300 light:text-slate-600"
                        >
                          <CheckCircle2 className="h-4 w-4 text-violet-400 light:text-violet-600 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 light:border-slate-200 bg-violet-500/10 light:bg-slate-100 px-3 py-1 font-mono text-xs text-violet-200 light:text-slate-800"
                      >
                        <TechBadgeIcon tech={tech} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                )}

                {(!selectedProject.liveUrl || !selectedProject.githubUrl) && (
                  <div className="rounded-xl border border-violet-500/20 light:border-slate-200 bg-[#050816]/75 light:bg-slate-50 p-3.5 flex items-start gap-2.5 text-xs text-slate-300 light:text-slate-600">
                    <Info className="h-4 w-4 text-violet-300 light:text-violet-600 shrink-0 mt-0.5" />
                    <span>
                      {selectedProject.liveUrl
                        ? 'Repository URL is currently a placeholder. Update githubUrl in src/data/portfolio.ts.'
                        : 'Live demo and repository URLs are currently placeholders. Update liveUrl and githubUrl in src/data/portfolio.ts.'}
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 light:border-slate-200 bg-white/5 light:bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-200 light:text-slate-800 hover:border-violet-400/50 hover:text-white light:hover:text-violet-800 transition-colors"
                    >
                      <FaGithub className="h-4 w-4" />
                      <span>View Repository</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onPlaceholderLink(
                          `${selectedProject.shortTitle} GitHub Link (Placeholder)`,
                          'Repository link has not been configured yet in src/data/portfolio.ts.'
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 light:border-slate-200 bg-white/5 light:bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-200 light:text-slate-700 hover:border-violet-400/50 hover:text-white light:hover:text-violet-800 transition-colors cursor-pointer"
                    >
                      <FaGithub className="h-4 w-4" />
                      <span>GitHub (Placeholder)</span>
                    </button>
                  )}

                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_rgba(139,92,246,0.4)] hover:brightness-110 transition-all"
                    >
                      <span>Open Live Site</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onPlaceholderLink(
                          `${selectedProject.shortTitle} Live Preview (Placeholder)`,
                          'Live deployment URL has not been configured yet in src/data/portfolio.ts.'
                        )
                      }
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                        selectedProject.theme === 'gold'
                          ? 'bg-[#D4AF37]/20 border border-[#E5C16C]/45 text-[#F6E9CE] light:text-[#6A4A10] hover:bg-[#D4AF37]/30'
                          : 'bg-violet-600/25 light:bg-violet-50 border border-violet-500/35 light:border-violet-300 text-violet-200 light:text-violet-700 hover:bg-violet-600/35 light:hover:bg-violet-100'
                      }`}
                    >
                      <span>Live Demo (Placeholder)</span>
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
