import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { EDITORIAL_EASE } from '../lib/motion';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const prefersReducedMotion = useReducedMotion();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Project Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
          We couldn&apos;t find that case study.
        </h1>
        <Link
          to="/#work"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--bg)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Selected Work
        </Link>
      </main>
    );
  }

  const nextProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <main className="pb-24 pt-10 sm:pt-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Selected Work
        </Link>

        <motion.header
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mt-8"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${
                project.isClientWork
                  ? 'bg-[var(--accent)] text-ivory'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)]'
              }`}
            >
              {project.classification}
            </span>
            <span className="font-mono text-xs text-[var(--muted)]">
              {project.year} · {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--ink-secondary)]">
            {project.subtitle}
          </p>

          {project.links.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                    link.kind === 'live'
                      ? 'bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-ivory'
                      : 'border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]'
                  }`}
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </motion.header>

        {/* Visual showcase */}
        <div className="mt-10">
          <ProjectArtwork kind={project.visualKind} />
        </div>

        {project.scopeNote && (
          <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/70 px-5 py-4 text-sm text-[var(--ink-secondary)]">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              Scope &amp; Attribution:{' '}
            </span>
            {project.scopeNote}
          </div>
        )}

        {/* Overview, Challenge, Contribution, Solution */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { label: 'Overview', body: project.overview },
            { label: 'Challenge', body: project.challenge },
            { label: 'Contribution', body: project.contribution },
            { label: 'Solution', body: project.solution },
          ].map((block) => (
            <section
              key={block.label}
              className="glass-panel rounded-3xl p-6 sm:p-7"
            >
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                {block.label}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {block.body}
              </p>
            </section>
          ))}
        </div>

        {/* Technology */}
        <section className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {project.technology.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-1.5 font-mono text-xs text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Screenshots / Architecture Previews */}
        <section className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Interface &amp; Architecture Previews
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <div
                key={shot.title}
                className="glass-panel rounded-3xl p-6"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                  {shot.type}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[var(--ink)]">
                  {shot.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)]">{shot.caption}</p>
                <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                  {shot.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 font-mono text-xs text-[var(--ink)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Results */}
        <section className="mt-10 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 p-6 sm:p-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Verified Results &amp; Scope
          </h2>
          <ul className="mt-4 space-y-3">
            {project.verifiedResults.map((result) => (
              <li
                key={result}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink)] sm:text-base"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{result}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Explore More & CTA */}
        <section className="mt-14 border-t border-[var(--border)] pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
              More Verified Work
            </h2>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] hover:bg-[var(--accent)] hover:text-ivory"
            >
              Start a similar project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {nextProjects.map((next) => (
              <Link
                key={next.slug}
                to={`/work/${next.slug}`}
                className="glass-panel group rounded-2xl p-5 transition-all hover:border-[var(--border-strong)]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {next.classification}
                </span>
                <div className="mt-2 flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                    {next.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted)] group-hover:text-[var(--ink)]" />
                </div>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{next.subtitle}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
