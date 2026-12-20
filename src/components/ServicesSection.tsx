import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { services } from '../data/services';
import type { ServiceCategoryId } from '../types/studio';
import { SectionHeading } from './SectionHeading';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../lib/motion';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

function ServiceIcon({ id }: { id: ServiceCategoryId }) {
  switch (id) {
    case 'web-software':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
          <rect x="4" y="7" width="32" height="24" rx="5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4 14h32" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.45" />
          <path d="M15 20l-4 3.5 4 3.5M25 20l4 3.5-4 3.5M21.5 18.5l-3 10" stroke="#C76535" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ai-solutions':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 3" />
          <circle cx="20" cy="20" r="5" fill="#E7A44B" fillOpacity="0.3" stroke="#C76535" strokeWidth="1.75" />
          <circle cx="20" cy="7" r="2.2" fill="currentColor" />
          <circle cx="31.5" cy="26.5" r="2.2" fill="currentColor" />
          <circle cx="8.5" cy="26.5" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'automation-analytics':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
          <rect x="6" y="23" width="6" height="10" rx="2" stroke="currentColor" strokeWidth="1.75" />
          <rect x="17" y="16" width="6" height="17" rx="2" fill="#E7A44B" fillOpacity="0.25" stroke="#C76535" strokeWidth="1.75" />
          <rect x="28" y="9" width="6" height="24" rx="2" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8 14l9-4 11-4" stroke="#C76535" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'creative-digital':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
          <path d="M20 6l12 7v14l-12 7-12-7V13l12-7Z" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="20" cy="20" r="4.5" fill="#E7A44B" fillOpacity="0.35" stroke="#C76535" strokeWidth="1.75" />
        </svg>
      );
  }
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<ServiceCategoryId | null>(null);

  return (
    <section id="services" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="01 · Capabilities"
            title="Four focused ways we help businesses build & evolve."
            description="Every engagement combines clean engineering, thoughtful design, and direct collaboration—without agency bloat."
          />
          <p className="max-w-xs font-mono text-xs leading-relaxed text-[var(--muted)]">
            Select any capability below to pre-fill your project enquiry.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => {
            const isHovered = hoveredId === service.id;
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.6, delay: index * 0.08, ease: EDITORIAL_EASE }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="glass-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 shadow-warm transition-all duration-300 hover:border-[var(--border-strong)] dark:shadow-warm-dark sm:p-9"
              >
                {/* Warm interactive hover glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-amber-warm/20 to-burnt/20 blur-2xl transition-opacity duration-500 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)] transition-colors group-hover:border-[var(--border-strong)]">
                      <ServiceIcon id={service.id} />
                    </div>
                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--muted)]">
                      {service.code}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold text-[var(--ink)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {service.shortExplanation}
                  </p>

                  <div className="mt-6 border-t border-[var(--border)] pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      Deliverables
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-[var(--ink)]"
                        >
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                  <p className="max-w-xs text-xs leading-relaxed text-[var(--muted)]">
                    {service.idealFor}
                  </p>
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.title)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--accent)] hover:text-ivory"
                  >
                    {service.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
