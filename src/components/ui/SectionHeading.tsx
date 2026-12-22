import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const isCentered = align === 'center';
  const titleWords = title.split(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 sm:mb-14 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-3 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-violet-500 to-sky-400" />
        <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-violet-300 light:text-violet-700 font-medium">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-bold tracking-tight text-white light:text-slate-900 leading-tight">
        {shouldReduceMotion ? (
          <>
            {title}{' '}
            <span className="text-gradient-accent">{highlight}</span>
          </>
        ) : (
          <>
            {titleWords.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="inline-block mr-[0.28em]"
              >
                {word}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: titleWords.length * 0.06 }}
              className="inline-block text-gradient-accent"
            >
              {highlight}
            </motion.span>
          </>
        )}
      </h2>

      {description && (
        <p className="mt-3.5 text-sm sm:text-base text-slate-400 light:text-slate-600 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
