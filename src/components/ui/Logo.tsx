import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  const iconDimensions =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';

  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      <motion.div
        whileHover={{ rotate: [0, -4, 4, 0], scale: 1.05 }}
        transition={{ duration: 0.4 }}
        className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#131b3d] to-[#080c21] light:from-violet-50 light:to-white border border-violet-500/35 light:border-violet-300/80 shadow-[0_0_20px_rgba(139,92,246,0.28)] light:shadow-[0_6px_18px_rgba(124,58,237,0.16)] ${iconDimensions}`}
      >
        <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-violet-500/15 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 relative z-10"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hkLogoGrad" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E9D5FF" />
              <stop offset="48%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <path
            d="M11 8V32M29 8V32M11 20H29"
            stroke="url(#hkLogoGrad)"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="8.5" r="2.6" fill="#C084FC" />
        </svg>
      </motion.div>

      {showText && (
        <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white light:text-slate-900">
          Hima<span className="text-gradient-accent">Kash</span>
        </span>
      )}
    </div>
  );
}
