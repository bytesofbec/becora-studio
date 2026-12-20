import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HeroVisual } from './HeroVisual';
import { MagneticButton } from './MagneticButton';
import { EDITORIAL_EASE } from '../lib/motion';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const mouseY = useSpring(rawY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (prefersReducedMotion || !wordmarkRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-letter', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.045,
        ease: 'power3.out',
      });
    }, wordmarkRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-[var(--border)] bg-warm-grid"
    >
      {/* Warm gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-amber-warm/20 blur-3xl dark:bg-amber-warm/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-[380px] w-[380px] rounded-full bg-burnt/15 blur-3xl dark:bg-burnt/10"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:pt-20">
        {/* Animated BECORA wordmark */}
        <div ref={wordmarkRef} className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex overflow-hidden font-display text-xs font-semibold tracking-[0.34em] text-[var(--accent)] sm:text-sm">
              {'BECORA STUDIO'.split('').map((char, idx) => (
                <span key={idx} className="hero-letter inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </div>
            <span className="hidden h-px w-12 bg-[var(--border-strong)] sm:inline-block" />
            <span className="hidden font-mono text-xs text-[var(--muted)] sm:inline-block">
              Boutique Digital Studio · Founder-Led
            </span>
          </div>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
            Ideas. Engineered. Elevated.
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-[var(--ink)] sm:text-6xl lg:text-[4.25rem]"
            >
              We turn ambitious ideas into{' '}
              <span className="text-warm-gradient">digital experiences.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
            >
              From thoughtfully crafted websites to intelligent applications, we help businesses build,
              improve, and evolve through technology.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => scrollToSection('#work')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-3.5 text-sm font-medium text-[var(--bg)] shadow-warm transition-all hover:bg-[var(--accent)] hover:text-ivory dark:shadow-warm-dark"
              >
                Explore our work
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-7 py-3.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)]"
              >
                Start a project
              </MagneticButton>
            </motion.div>

            {/* Honest studio highlights */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.36 }}
              className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-7 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Model
                </p>
                <p className="mt-1.5 font-display text-base font-medium text-[var(--ink)]">
                  Founder-led studio
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Disciplines
                </p>
                <p className="mt-1.5 font-display text-base font-medium text-[var(--ink)]">
                  Web · AI · Automation · Brand
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Approach
                </p>
                <p className="mt-1.5 font-display text-base font-medium text-[var(--ink)]">
                  Direct collaboration
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual
              mouseX={mouseX}
              mouseY={mouseY}
              prefersReducedMotion={prefersReducedMotion}
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 flex items-center justify-between border-t border-[var(--border)] pt-6">
          <button
            type="button"
            onClick={() => scrollToSection('#services')}
            className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] transition-transform group-hover:translate-y-0.5">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            Scroll to explore services
          </button>
          <span className="hidden font-mono text-xs text-[var(--muted)] sm:inline">
            Crafted with clarity &amp; precision
          </span>
        </div>
      </div>
    </section>
  );
}
