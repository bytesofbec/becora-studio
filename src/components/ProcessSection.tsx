import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processStages } from '../data/process';
import { SectionHeading } from './SectionHeading';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !timelineRef.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 78%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      );
    }, timelineRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="process" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 · Our Process"
          title="A clear four-stage rhythm from idea to launch."
          description="Structured enough to keep momentum high, flexible enough to adapt as your product takes shape."
        />

        <div ref={timelineRef} className="relative mt-16">
          {/* Desktop scroll-triggered progress rail */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-[var(--border)] lg:block"
          >
            <div
              ref={lineRef}
              className="h-full origin-left bg-gradient-to-r from-burnt via-amber-warm to-terracotta"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processStages.map((stage, index) => (
              <motion.div
                key={stage.step}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: index * 0.1, ease: EDITORIAL_EASE }}
                className="relative pt-2 lg:pt-14"
              >
                {/* Node dot */}
                <div className="mb-4 flex items-center gap-3 lg:mb-0">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] font-mono text-xs font-medium text-[var(--accent)] lg:absolute lg:left-0 lg:top-2">
                    {stage.step}
                  </span>
                </div>

                <div className="glass-panel h-full rounded-3xl p-6 shadow-warm dark:shadow-warm-dark">
                  <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {stage.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-4">
                    {stage.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-2 font-mono text-[11px] text-[var(--muted)]"
                      >
                        <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
