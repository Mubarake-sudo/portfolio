'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Curseur créatif uniquement sur desktop (pointeur précis) et désactivé si reduced-motion est actif
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      if (labelled) {
        setCursorLabel(labelled.getAttribute('data-cursor'));
        setIsInteractive(true);
        return;
      }

      const clickable = target?.closest('a, button, input, textarea, [role="button"]');
      setCursorLabel(null);
      setIsInteractive(Boolean(clickable));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: cursorLabel ? 1 : isInteractive ? 1.5 : 1,
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center"
    >
      {cursorLabel ? (
        <div className="px-3.5 py-1.5 rounded-full bg-electric text-white font-mono text-[10px] uppercase tracking-[0.2em] shadow-lg">
          {cursorLabel}
        </div>
      ) : (
        <div
          className={`rounded-full border transition-colors duration-200 ${
            isInteractive
              ? 'w-8 h-8 border-electric bg-electric/10'
              : 'w-4 h-4 border-electric/80 bg-transparent'
          }`}
        />
      )}
    </motion.div>
  );
}
