import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { studioConfig } from '../config/studio';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goTo = (hash: string) => {
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/60">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="font-display text-lg font-semibold tracking-[0.14em] text-[var(--ink)]">
              {studioConfig.brandName}
            </Link>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              {studioConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              A founder-led boutique digital studio by {studioConfig.founderName}, crafting
              thoughtful web experiences, intelligent software, automation, and creative digital
              work.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Services', hash: '#services' },
                { label: 'Selected Work', hash: '#work' },
                { label: 'Why Becora', hash: '#why-becora' },
                { label: 'Our Process', hash: '#process' },
                { label: 'Founder', hash: '#founder' },
                { label: 'Start a Project', hash: '#contact' },
              ].map((item) => (
                <li key={item.hash}>
                  <button
                    type="button"
                    onClick={() => goTo(item.hash)}
                    className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Connect
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <a
                href={studioConfig.founderLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
              >
                Rebecca Mathews on LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={studioConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
              >
                GitHub (@bytesofbec)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              {studioConfig.personalPortfolioUrl ? (
                <a
                  href={studioConfig.personalPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
                >
                  Personal Portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="text-xs text-[var(--muted)]">
                  Personal portfolio link will be added once the domain is finalized.
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {studioConfig.brandName}. Founded by {studioConfig.founderName}.</p>
          <p>{studioConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
