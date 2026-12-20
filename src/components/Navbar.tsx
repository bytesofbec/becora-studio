import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Why Becora', href: '#why-becora' },
  { label: 'Process', href: '#process' },
  { label: 'Founder', href: '#founder' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          to="/"
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="Becora Studio home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-display text-sm font-bold text-[var(--ink)] transition-transform duration-300 group-hover:scale-105">
            B
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-[0.14em] text-[var(--ink)]">
              BECORA STUDIO
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
              Ideas. Engineered. Elevated.
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleSectionLink(item.href)}
              className="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <div className="hidden sm:block">
            <MagneticButton
              onClick={() => handleSectionLink('#contact')}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-all hover:bg-[var(--accent)] hover:text-ivory"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] lg:hidden"
          >
            <div className="flex flex-col gap-2 px-5 py-5">
              {navLinks.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleSectionLink(item.href)}
                  className="rounded-xl px-3 py-2.5 text-left font-display text-base font-medium text-[var(--ink)] hover:bg-[var(--bg-elevated)]"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleSectionLink('#contact')}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-ivory"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
