import { motion, MotionValue, useTransform } from 'framer-motion';

interface HeroVisualProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  prefersReducedMotion: boolean | null;
}

const floatingLabels = [
  { text: 'Web & Software', position: 'top-6 left-4 sm:left-2', delay: 0.2 },
  { text: 'AI & ML Systems', position: 'top-14 right-2 sm:-right-4', delay: 0.35 },
  { text: 'Automation & Data', position: 'bottom-16 left-0 sm:-left-6', delay: 0.5 },
  { text: 'Creative Digital', position: 'bottom-6 right-4 sm:right-2', delay: 0.65 },
];

export function HeroVisual({ mouseX, mouseY, prefersReducedMotion }: HeroVisualProps) {
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);
  const orbX = useTransform(mouseX, [-0.5, 0.5], [-18, 18]);
  const orbY = useTransform(mouseY, [-0.5, 0.5], [-18, 18]);

  return (
    <div className="relative flex min-h-[380px] items-center justify-center sm:min-h-[460px] lg:min-h-[520px]">
      {/* Warm ambient aura */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: orbX, y: orbY }}
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-burnt/30 via-amber-warm/35 to-terracotta/20 blur-3xl sm:h-96 sm:w-96"
      />

      {/* Interactive 3D sculptural composition */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformPerspective: 900,
              }
        }
        className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96"
      >
        {/* Outer architectural orbital ring */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 rounded-full border border-dashed border-[var(--border-strong)]"
        />

        {/* Secondary tilted glass ring */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-9 rounded-full border border-[var(--border)] bg-gradient-to-br from-amber-warm/10 via-transparent to-burnt/10 shadow-glow-amber"
        />

        {/* Core 3D-inspired warm sphere */}
        <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[var(--border-strong)] bg-gradient-to-br from-[#f6f0e7] via-[#e7a44b]/35 to-[#c76535]/45 shadow-warm dark:from-[#332923] dark:via-[#c76535]/35 dark:to-[#171311] dark:shadow-warm-dark sm:h-52 sm:w-52">
          <div className="absolute inset-3 rounded-full border border-ivory/30 bg-gradient-to-tl from-terracotta/30 via-transparent to-amber-warm/40 blur-[1px]" />

          {/* Studio geometric monogram */}
          <svg
            viewBox="0 0 120 120"
            className="relative h-24 w-24 text-[var(--ink)] sm:h-28 sm:w-28"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="60" r="48" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" />
            <path
              d="M38 30h24c10.5 0 17.5 6 17.5 14.5 0 5.8-3.4 10.4-8.8 12.5 6.8 2 11 7.2 11 14 0 9.6-7.5 15.5-18.7 15.5H38V30Z"
              stroke="currentColor"
              strokeWidth="2.2"
            />
            <path
              d="M50 42h10.5c5.1 0 8.2 2.5 8.2 6.4 0 3.9-3.1 6.3-8.2 6.3H50V42Zm0 21.5h12c5.6 0 9 2.6 9 6.8 0 4.3-3.4 7-9 7H50V63.5Z"
              fill="currentColor"
              fillOpacity="0.14"
            />
            <circle cx="88" cy="30" r="5" fill="#C76535" />
          </svg>
        </div>

        {/* Subtle geometric nodes */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-5, 5, -5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-8 top-12 h-4 w-4 rounded-full bg-amber-warm shadow-glow-amber"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [5, -5, 5] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-12 left-10 h-3 w-3 rounded-full bg-burnt shadow-glow-burnt"
        />
      </motion.div>

      {/* Floating service labels */}
      {floatingLabels.map((label) => (
        <motion.div
          key={label.text}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: label.delay, ease: [0.22, 1, 0.36, 1] }}
          className={`glass-panel absolute ${label.position} rounded-full px-3.5 py-1.5 shadow-warm dark:shadow-warm-dark`}
        >
          <span className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-wide text-[var(--ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            {label.text}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
