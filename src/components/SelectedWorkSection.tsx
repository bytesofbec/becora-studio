import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { SectionHeading } from './SectionHeading';
import { ProjectArtwork } from './ProjectArtwork';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../lib/motion';

type WorkFilter = 'all' | 'client' | 'engineering';

export function SelectedWorkSection() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<WorkFilter>('all');

  const filtered = projects.filter((project) => {
    if (filter === 'client') return project.isClientWork;
    if (filter === 'engineering') return !project.isClientWork;
    return true;
  });

  return (
    <section id="work" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="02 · Selected Work"
            title="Verified projects, built with transparency."
            description="Paid client delivery is clearly distinguished from independent engineering, technical assessments, academic builds, and scoped prototypes."
          />

          <div
            role="tablist"
            aria-label="Filter projects by engagement type"
            className="inline-flex flex-wrap gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5"
          >
            {[
              { id: 'all' as const, label: 'All Projects' },
              { id: 'client' as const, label: 'Paid Client Work' },
              { id: 'engineering' as const, label: 'Independent & Academic' },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {filtered.map((project, index) => {
            const isFeaturedWide = index === 0 && filter === 'all';
            return (
              <motion.article
                key={project.slug}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.6, delay: index * 0.06, ease: EDITORIAL_EASE }}
                className={isFeaturedWide ? 'md:col-span-2' : ''}
              >
                <Link
                  to={`/work/${project.slug}`}
                  data-cursor="project"
                  className="glass-panel group block overflow-hidden rounded-3xl p-6 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] dark:shadow-warm-dark sm:p-8"
                >
                  <div className={isFeaturedWide ? 'grid items-center gap-8 lg:grid-cols-12' : ''}>
                    <div className={isFeaturedWide ? 'lg:col-span-6' : ''}>
                      <ProjectArtwork kind={project.visualKind} compact={!isFeaturedWide} />
                    </div>

                    <div className={isFeaturedWide ? 'lg:col-span-6' : 'mt-6'}>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${
                            project.isClientWork
                              ? 'bg-[var(--accent)] text-ivory'
                              : 'border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)]'
                          }`}
                        >
                          {project.classification}
                        </span>
                        <span className="font-mono text-xs text-[var(--muted)]">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-4 flex items-center justify-between gap-3 font-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
                        <span>{project.title}</span>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[var(--accent)]">
                          <ArrowUpRight className="h-4 w-4 text-[var(--ink)]" />
                        </span>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                        {project.subtitle}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technology.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/70 px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
