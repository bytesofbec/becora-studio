import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../lib/motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className="max-w-3xl"
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-[var(--ink)] sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
