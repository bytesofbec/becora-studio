import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState<'default' | 'pointer' | 'project'>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="project"]')) {
        setHoverState('project');
      } else if (target.closest('a, button, [role="button"], select, input, textarea')) {
        setHoverState('pointer');
      } else {
        setHoverState('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, prefersReducedMotion, visible]);

  if (!enabled || !visible) return null;

  const size = hoverState === 'project' ? 68 : hoverState === 'pointer' ? 38 : 18;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:flex items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent)]/12 backdrop-blur-[2px] transition-colors duration-200"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
    >
      {hoverState === 'project' ? (
        <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-[var(--ink)]">
          View
        </span>
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
      )}
    </motion.div>
  );
}
