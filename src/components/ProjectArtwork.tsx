import type { ProjectVisualKind } from '../types/studio';

interface ProjectArtworkProps {
  kind: ProjectVisualKind;
  compact?: boolean;
}

export function ProjectArtwork({ kind, compact = false }: ProjectArtworkProps) {
  const heightClass = compact ? 'h-48 sm:h-56' : 'h-60 sm:h-72';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[#ede2d3] via-[#f6f0e7] to-[#e7a44b]/20 dark:from-[#221b17] dark:via-[#171311] dark:to-[#c76535]/20 ${heightClass}`}
    >
      <div className="bg-warm-grid absolute inset-0 opacity-60" />

      {kind === 'juplu' && (
        <div className="relative flex h-full items-center justify-between p-6">
          <div className="space-y-3">
            <span className="inline-block rounded-full bg-burnt/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
              juplu.in · Jamstack
            </span>
            <div className="font-display text-2xl font-semibold text-[var(--ink)]">
              Roasted Makhana Storefront
            </div>
            <div className="flex gap-2">
              {['React 18', 'Decap CMS', 'SEO'].map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--ink-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-gradient-to-tr from-burnt/25 to-amber-warm/40 sm:flex">
            <div className="h-14 w-14 rounded-full border border-ivory/40 bg-burnt/30" />
          </div>
        </div>
      )}

      {kind === 'algovi' && (
        <div className="relative flex h-full flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[var(--surface)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
              Sorting · Search · DES 16-Round
            </span>
            <span className="font-mono text-[10px] text-[var(--muted)]">57 Vitest Tests</span>
          </div>
          <div className="flex items-end gap-2.5 pt-4">
            {[38, 68, 52, 88, 44, 76, 94, 60].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-lg border border-[var(--border)] transition-all ${
                  i === 3 || i === 6
                    ? 'bg-gradient-to-t from-burnt to-amber-warm'
                    : 'bg-[var(--surface)]'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {kind === 'hsr' && (
        <div className="relative flex h-full flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[var(--surface)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
              Firestore · Live Countdown
            </span>
            <span className="font-mono text-[10px] text-[var(--muted)]">HSR-2026</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {['Day 1 Agenda', 'Validation', 'Ticket Pass'].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3"
              >
                <div className="h-2 w-8 rounded-full bg-[var(--accent)]/60" />
                <p className="mt-2 font-mono text-[10px] text-[var(--ink)]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === 'campus' && (
        <div className="relative flex h-full flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[var(--surface)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
              AngularJS + Node.js RBAC
            </span>
            <span className="font-mono text-[10px] text-[var(--muted)]">TC-01..TC-20</span>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
              <span className="font-mono text-[11px] text-[var(--ink)]">Student Session</span>
              <span className="rounded-full bg-amber-warm/20 px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                HttpOnly Cookie
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
              <span className="font-mono text-[11px] text-[var(--ink)]">Admin Governance</span>
              <span className="rounded-full bg-burnt/20 px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                bcrypt + RBAC
              </span>
            </div>
          </div>
        </div>
      )}

      {kind === 'bhumap' && (
        <div className="relative flex h-full flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[var(--surface)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
              SIH 2026 · ID 26018
            </span>
            <span className="font-mono text-[10px] text-[var(--muted)]">Scoped Architecture</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['Scan', 'OCR', 'Review', 'GIS Map'].map((stage, i) => (
              <div
                key={stage}
                className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3"
              >
                <span className="font-mono text-[10px] text-[var(--accent)]">0{i + 1}</span>
                <span className="mt-1 font-display text-xs font-medium text-[var(--ink)]">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
