import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { studioConfig } from '../config/studio';
import { SectionHeading } from './SectionHeading';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../lib/motion';

export function FounderSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="founder" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial Founder Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-3xl p-8 shadow-warm dark:shadow-warm-dark">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-warm/30 to-burnt/25 blur-2xl"
              />
              <div className="relative flex flex-col items-start">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-burnt/20 via-amber-warm/25 to-terracotta/20 font-display text-2xl font-semibold text-[var(--ink)]">
                  RM
                </div>
                <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  Founder · Becora Studio
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--ink)]">
                  {studioConfig.founderName}
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                  Mathematics · Artificial Intelligence &amp; Data Science
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'Full-Stack Web',
                    'AI & Data Science',
                    'Workflow Automation',
                    'Digital Craft',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Biography & Links */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <SectionHeading
              eyebrow="05 · Meet the Founder"
              title="A personal approach to building better technology."
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              <p>
                Hello, I&apos;m Rebecca Mathews, founder of Becora Studio. With a background in
                Mathematics and Artificial Intelligence &amp; Data Science, I enjoy combining
                technical thinking with creative problem-solving.
              </p>
              <p>
                I started Becora to help businesses turn their ideas into practical digital
                solutions through thoughtful development, intelligent technology, and personal
                collaboration.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={studioConfig.founderLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-ivory"
              >
                Connect on LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={studioConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
              >
                GitHub (@bytesofbec)
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {studioConfig.personalPortfolioUrl && (
                <a
                  href={studioConfig.personalPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
                >
                  Personal Portfolio
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            {!studioConfig.personalPortfolioUrl && (
              <p className="mt-4 font-mono text-xs text-[var(--muted)]">
                Personal portfolio URL will be linked here once the final domain is live.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
