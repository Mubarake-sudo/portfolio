'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import type { ReactNode } from 'react';

// Courbe d'accélération éditoriale commune à toutes les transitions du site
export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

// Révèle un titre ou une ligne en la faisant glisser hors d'un masque invisible
export function MaskReveal({
  children,
  delay = 0,
  duration = 0.8,
  className = '',
  immediate = false,
}: MaskRevealProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      {immediate ? (
        <motion.div
          initial={{ y: '105%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.div>
      ) : (
        <motion.div
          initial={{ y: '105%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

// Apparition douce au scroll pour les paragraphes, cartes et blocs éditoriaux
export function FadeUp({ children, delay = 0, y = 24, className = '' }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Barre de progression ultra-fine fixée tout en haut du viewport
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-electric pointer-events-none"
    />
  );
}
