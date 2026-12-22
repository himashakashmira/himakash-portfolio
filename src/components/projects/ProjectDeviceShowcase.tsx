import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Maximize2, Crown } from 'lucide-react';
import rentlankaReal from '../../assets/rentlanka-real.jpg';
import rentlankaListing from '../../assets/rentlanka-listing.jpg';
import aurumReal from '../../assets/aurum-real.jpg';
import rasaDealScreen1 from '../../assets/rasadeal-screen-1.jpg';
import rasaDealScreen2 from '../../assets/rasadeal-screen-2.jpg';
import { ProjectItem } from '../../data/portfolio';

interface ProjectDeviceShowcaseProps {
  project: ProjectItem;
  onInspectDetails: () => void;
}

const GOLD_PARTICLES = [
  { left: '9%', top: '26%', size: 4, delay: 0, duration: 4.1 },
  { left: '89%', top: '22%', size: 3.5, delay: 0.6, duration: 4.7 },
  { left: '14%', top: '76%', size: 3, delay: 1.2, duration: 3.9 },
  { left: '87%', top: '74%', size: 4, delay: 0.3, duration: 4.5 },
  { left: '34%', top: '18%', size: 2.5, delay: 0.9, duration: 4.3 },
  { left: '68%', top: '84%', size: 3, delay: 1.5, duration: 4.2 },
  { left: '51%', top: '16%', size: 2.5, delay: 0.4, duration: 3.8 },
];

export function ProjectDeviceShowcase({
  project,
  onInspectDetails,
}: ProjectDeviceShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const isGold = project.theme === 'gold';

  return (
    <div
      className={`relative h-[248px] sm:h-[262px] w-full overflow-hidden select-none border-b border-transparent light:border-slate-200/75 ${
        isGold ? 'bg-[#09080D]' : 'bg-[#060A1D]'
      }`}
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: isGold
            ? 'radial-gradient(rgba(226,194,117,0.22) 1px, transparent 1px)'
            : 'radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Project-specific ambient lighting */}
      {project.theme === 'emerald' && (
        <>
          <div className="pointer-events-none absolute -top-12 -left-10 h-44 w-44 rounded-full bg-emerald-500/22 blur-3xl transition-opacity duration-500 group-hover:opacity-90" />
          <div className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-violet-600/20 blur-3xl" />
        </>
      )}

      {project.theme === 'gold' && (
        <>
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-44 w-64 rounded-full bg-[#D4AF37]/24 blur-3xl"
          />
          <div className="pointer-events-none absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-[#F3DFA2]/18 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-[#B88B32]/22 blur-3xl" />
        </>
      )}

      {project.theme === 'violet' && (
        <>
          <div className="pointer-events-none absolute -top-12 -left-8 h-44 w-44 rounded-full bg-purple-500/25 blur-3xl transition-opacity duration-500 group-hover:opacity-90" />
          <div className="pointer-events-none absolute -bottom-10 right-0 h-40 w-40 rounded-full bg-rose-500/20 blur-3xl" />
        </>
      )}

      {/* Stage 1: RentLanka Real Screenshot Browser + Floating Listing Form Preview */}
      {project.thumbnailKey === 'rentlanka' && (
        <div className="relative h-full w-full p-4 pt-12 flex items-center justify-center">
          {/* Main Desktop Browser Mockup with REAL RentLanka Screenshot */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [-2, 2, -2] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-[92%] -translate-x-2 -translate-y-1 overflow-hidden rounded-xl border border-emerald-400/30 bg-[#071514] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85),0_0_25px_rgba(16,185,129,0.16)] transition-transform duration-500 ease-out group-hover:scale-[1.045]"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0A1328] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <div className="rounded-md bg-[#050816]/80 border border-white/10 px-2.5 py-0.5 font-mono text-[9px] text-emerald-300/90">
                rentlanka-fe.vercel.app
              </div>
              <span className="w-6" />
            </div>

            <div className="relative aspect-[16/7.2] w-full overflow-hidden bg-white">
              <img
                src={rentlankaReal}
                alt="RentLanka real platform interface showing Sri Lanka vehicle and equipment rentals"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Secondary Floating Real Listing Form Preview */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [2, -3, 2] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-3 right-3 z-20 w-[48%] max-w-[186px] overflow-hidden rounded-xl border border-emerald-400/50 bg-[#071514] shadow-[0_18px_36px_rgba(0,0,0,0.9),0_0_22px_rgba(16,185,129,0.28)] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1.5 group-hover:scale-[1.04]"
          >
            <div className="flex items-center justify-between border-b border-emerald-400/20 bg-[#081726] px-2 py-1">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-mono text-[8px] text-emerald-200 truncate">
                  /list-your-item
                </span>
              </div>
              <span className="text-[7.5px] font-medium text-emerald-300">Live UI</span>
            </div>
            <div className="aspect-[16/8.2] w-full overflow-hidden bg-white">
              <img
                src={rentlankaListing}
                alt="RentLanka real item listing form screenshot"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      )}

      {/* Stage 2: AURUM JEWELS Luxury Desktop Browser Mockup & Gold Particles */}
      {project.thumbnailKey === 'aurum' && (
        <div
          className="relative h-full w-full p-4 pt-12 flex items-center justify-center"
          style={{ perspective: '1000px' }}
        >
          {/* Floating Gold Particles & Subtle Sparkles */}
          {GOLD_PARTICLES.map((particle, idx) => (
            <motion.span
              key={idx}
              aria-hidden="true"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
              }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [-5, 5, -5],
                      x: idx % 2 === 0 ? [-2, 2, -2] : [2, -2, 2],
                      opacity: [0.35, 0.95, 0.35],
                      scale: [0.9, 1.25, 0.9],
                    }
              }
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute z-20 rounded-full bg-[#F3DFA2] shadow-[0_0_10px_rgba(212,175,55,0.9)]"
            />
          ))}

          {/* Luxury Desktop Browser Frame with Real AURUM JEWELS Screenshot */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [-2.5, 2.5, -2.5] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 w-[94%] overflow-hidden rounded-xl p-[1.2px] bg-gradient-to-br from-[#F3DFA2]/75 via-[#B88B32]/50 to-[#E5C16C]/70 shadow-[0_24px_55px_-12px_rgba(0,0,0,0.92),0_0_32px_rgba(212,175,55,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.045] group-hover:-translate-y-1"
          >
            <div className="overflow-hidden rounded-[calc(0.75rem-1px)] bg-[#110F14]">
              {/* Realistic Luxury Browser Chrome */}
              <div className="flex items-center justify-between border-b border-[#E5C16C]/20 bg-[#151218] px-3 py-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E5C16C]/75" />
                  <span className="h-2 w-2 rounded-full bg-[#D9C5A0]/50" />
                  <span className="h-2 w-2 rounded-full bg-white/30" />
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-md border border-[#E5C16C]/25 bg-[#09080D]/90 px-3 py-0.5">
                  <Crown className="h-2.5 w-2.5 text-[#E5C16C]" />
                  <span className="font-mono text-[9px] tracking-wider text-[#F3DFA2]">
                    AURUM JEWELS &bull; Luxury Atelier
                  </span>
                </div>

                <span className="h-1.5 w-1.5 rounded-full bg-[#E5C16C] shadow-[0_0_6px_#E5C16C]" />
              </div>

              {/* Exact Real AURUM JEWELS Website Screenshot */}
              <div className="relative aspect-[1024/473] w-full overflow-hidden bg-[#FAF7F0]">
                <img
                  src={aurumReal}
                  alt="AURUM JEWELS luxury jewellery platform interface showing Timeless Radiance hero and daily gold rates"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />

                {/* Subtle Glass Screen Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-[#F3DFA2]/[0.14] opacity-75"
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Stage 3: Rasa Deal Dual Realistic iPhone-Style Overlapping Showcase */}
      {project.thumbnailKey === 'rasadeal' && (
        <div
          className="relative h-full w-full pt-10 pb-2 px-4 flex items-center justify-center"
          style={{ perspective: '1000px' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_45%_58%,rgba(139,92,246,0.28),rgba(236,72,153,0.14)_45%,transparent_72%)] opacity-80 group-hover:opacity-100 transition-opacity duration-500"
          />

          {[
            { left: '16%', top: '34%', size: 4, color: 'bg-violet-300', delay: 0 },
            { left: '82%', top: '28%', size: 3, color: 'bg-pink-300', delay: 0.7 },
            { left: '22%', top: '78%', size: 3, color: 'bg-purple-300', delay: 1.3 },
            { left: '84%', top: '72%', size: 4, color: 'bg-fuchsia-300', delay: 0.4 },
            { left: '52%', top: '24%', size: 2.5, color: 'bg-violet-200', delay: 1.0 },
          ].map((p, idx) => (
            <motion.span
              key={idx}
              aria-hidden="true"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [-5, 5, -5], opacity: [0.35, 0.85, 0.35] }
              }
              transition={{
                duration: 3.6 + idx * 0.4,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`pointer-events-none absolute rounded-full ${p.color} shadow-[0_0_8px_rgba(217,70,239,0.75)]`}
            />
          ))}

          <div className="relative flex items-center justify-center w-full max-w-[260px] h-[212px]">
            {/* Secondary Smartphone (Slightly Behind, Right-Tilted) */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [3, -3, 3] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 translate-x-9 sm:translate-x-10 translate-y-1.5 rotate-[8deg] transition-transform duration-500 ease-out group-hover:translate-x-12 group-hover:-translate-y-1 group-hover:rotate-[11deg] group-hover:scale-[1.03]"
            >
              <div className="relative rounded-[20px] p-[3.5px] bg-gradient-to-br from-slate-400/55 via-slate-700/70 to-pink-400/40 shadow-[0_22px_45px_rgba(2,6,23,0.9),0_0_26px_rgba(236,72,153,0.22)]">
                <span
                  aria-hidden="true"
                  className="absolute -right-[2px] top-11 h-7 w-[2px] rounded-r-sm bg-slate-400/60"
                />

                <div className="relative h-[182px] aspect-[9/16] overflow-hidden rounded-[17px] bg-[#0B0F22] ring-1 ring-black/80">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 z-20 h-[6px] w-7 rounded-full bg-black/90 shadow-inner"
                  />
                  <img
                    src={rasaDealScreen2}
                    alt="Rasa Deal mobile app splash screen — Save More Enjoy More"
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/[0.06] to-white/[0.16] opacity-70"
                  />
                </div>
              </div>
            </motion.div>

            {/* Primary Smartphone (Foreground, Left-Tilted) */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [-3, 3, -3] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute z-20 -translate-x-8 sm:-translate-x-9 -translate-y-0.5 rotate-[-5deg] transition-transform duration-500 ease-out group-hover:-translate-x-10 group-hover:-translate-y-2.5 group-hover:rotate-[-7.5deg] group-hover:scale-[1.05]"
            >
              <div className="relative rounded-[22px] p-[4px] bg-gradient-to-br from-violet-300/60 via-slate-700/80 to-purple-400/50 shadow-[0_26px_55px_rgba(2,6,23,0.95),0_0_32px_rgba(168,85,247,0.34)]">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2px] top-10 h-5 w-[2px] rounded-l-sm bg-slate-400/60"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[2px] top-16 h-5 w-[2px] rounded-l-sm bg-slate-400/60"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-[2px] top-12 h-8 w-[2px] rounded-r-sm bg-slate-400/60"
                />

                <div className="relative h-[196px] aspect-[460/1024] overflow-hidden rounded-[18px] bg-[#0B0F22] ring-1 ring-black/80">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 z-20 h-[6px] w-7 rounded-full bg-black/90"
                  />
                  <img
                    src={rasaDealScreen1}
                    alt="Rasa Deal mobile app home screen showing food deals and categories"
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/[0.15] via-transparent to-transparent opacity-60"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Top Overlay Badges & Quick Inspect Trigger */}
      <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span
            className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider backdrop-blur-md ${
              isGold
                ? 'border-[#E5C16C]/35 bg-[#09080D]/85 text-[#F3DFA2]'
                : 'border-white/15 bg-[#050816]/85 text-violet-200'
            }`}
          >
            PROJECT {project.number}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur-md ${
              isGold
                ? 'border-[#E5C16C]/45 bg-[#D4AF37]/15 text-[#F6E9CE]'
                : project.previewType === 'real-screenshot'
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                  : 'border-violet-400/35 bg-violet-500/15 text-violet-200'
            }`}
          >
            <Sparkles className="h-2.5 w-2.5" />
            <span>{project.previewLabel}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onInspectDetails}
          title={`Inspect ${project.shortTitle} details`}
          aria-label={`Inspect ${project.shortTitle} details`}
          className={`flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
            isGold
              ? 'border-[#E5C16C]/35 bg-[#09080D]/85 text-[#F3DFA2] hover:border-[#F3DFA2]/75 hover:text-white'
              : 'border-white/15 bg-[#050816]/85 text-slate-300 hover:border-violet-400/60 hover:text-white'
          }`}
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Bottom Edge Blend */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent z-10 light:opacity-0 ${
          isGold ? 'from-[#0B0B12]' : 'from-[#0B1026]'
        }`}
      />
    </div>
  );
}
