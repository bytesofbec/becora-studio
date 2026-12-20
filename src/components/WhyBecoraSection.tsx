import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { differentiators } from '../data/process';
import { SectionHeading } from './SectionHeading';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../lib/motion';

export function WhyBecoraSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(differentiators[0].id);

  const active = differentiators.find((d) => d.id === activeId) ?? differentiators[0];

  return (
    <section id="why-becora" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 · Why Becora"
          title="Boutique focus, engineered for real outcomes."
          description="We intentionally stay small and founder-led so every project gets senior attention from first conversation to production launch."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Interactive selector */}
          <div className="space-y-4 lg:col-span-5">
            {differentiators.map((item, idx) => {
              const isSelected = item.id === activeId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-warm dark:shadow-warm-dark'
                      : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--accent)]">
                      {item.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'
                      }`}
                    />
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{item.headline}</p>
                </motion.button>
              );
            })}
          </div>

          {/* Challenge-to-solution storytelling panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="glass-panel flex h-full flex-col justify-between rounded-3xl p-7 shadow-warm dark:shadow-warm-dark sm:p-10"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                    {active.number} · Challenge → Solution
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
                    {active.title}
                  </h3>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                        {active.challengeLabel}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {active.challenge}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-amber-warm/12 to-burnt/10 p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                        {active.solutionLabel}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">
                        {active.solution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-[var(--border)] pt-5">
                  <p className="font-mono text-xs text-[var(--muted)]">
                    Transparent communication · No middle layers · Built to last
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
