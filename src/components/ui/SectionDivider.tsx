import { motion } from 'framer-motion';

export function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="relative flex items-center justify-center py-2">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"
        />
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="absolute h-2 w-2 rounded-full border border-violet-300/60 light:border-violet-400 bg-[#050816] light:bg-[#F8FAFC] shadow-[0_0_12px_rgba(139,92,246,0.85)]"
        />
      </div>
    </div>
  );
}
