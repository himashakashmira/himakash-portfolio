import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../../data/portfolio';

export function PageLoader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 950);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816] light:bg-[#F8FAFC]"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative flex flex-col items-center gap-4"
          >
            {/* Outer subtle glowing halo */}
            <div className="absolute -inset-6 rounded-full bg-violet-600/20 blur-2xl" />

            {/* Minimalist H Monogram */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/40 light:border-violet-300 bg-[#0B1026] light:bg-white shadow-[0_0_35px_rgba(139,92,246,0.35)] light:shadow-[0_12px_30px_rgba(124,58,237,0.18)]">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8"
              >
                <motion.path
                  d="M11 8V32M29 8V32M11 20H29"
                  stroke="#A855F7"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                />
              </svg>
            </div>

            <div className="text-center">
              <p className="font-display text-lg font-bold tracking-wider text-white light:text-slate-900">
                {PROFILE.brandName}
              </p>
              <div className="mt-2 h-0.5 w-28 overflow-hidden rounded-full bg-slate-800 light:bg-slate-200">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-gradient-to-r from-violet-500 via-purple-400 to-indigo-400"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
