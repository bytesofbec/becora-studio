import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ThemeMode } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -25, opacity: 0, scale: 0.75 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center"
      >
        {isDark ? <Sun className="h-4 w-4 text-amber-warm" /> : <Moon className="h-4 w-4 text-espresso" />}
      </motion.span>
    </button>
  );
}
