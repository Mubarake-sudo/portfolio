'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Download, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EDITORIAL_EASE, MaskReveal } from '@/components/ui/MotionPrimitives';

interface HeroProps {
  onOpenCv: () => void;
}

// Hero pleine largeur sans photo : typographie condensée monumentale et composition éditoriale monochrome
export default function Hero({ onOpenCv }: HeroProps) {
  const { t } = useTranslation();

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-canvas text-ink flex flex-col justify-between pt-28 sm:pt-32 pb-12 sm:pb-16"
    >
      <div className="editorial-container flex-1 flex flex-col justify-between gap-12 lg:gap-16">
        {/* Ligne supérieure : rôle + localisation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink">
            {t('hero.role')}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
            {t('hero.location')}
          </span>
        </motion.div>

        {/* Typographie condensée monumentale exploitant toute la largeur */}
        <div className="my-auto py-4">
          <h1 className="font-display font-bold uppercase tracking-condensed leading-[0.88] text-[clamp(3.6rem,13.5vw,11.5rem)] text-accent select-none">
            <MaskReveal immediate delay={0.08} duration={0.85}>
              <span className="block">MUBARAKE</span>
            </MaskReveal>
            <MaskReveal immediate delay={0.2} duration={0.85}>
              <span className="block text-ink/90 sm:text-right">ADEREMOU</span>
            </MaskReveal>
          </h1>
        </div>

        {/* Bandeau inférieur équilibré : présentation à gauche, actions sobres à droite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-8 border-t border-white/10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 text-lg sm:text-xl lg:text-[22px] text-ink/85 leading-[1.55] max-w-2xl"
          >
            {t('hero.tagline')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 bg-accent text-canvas px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-opacity duration-300 hover:opacity-85"
            >
              <span>{t('hero.ctaProjects')}</span>
              <ArrowDownRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </button>

            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2 border border-white/15 bg-surface px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <FileText size={14} />
              <span>{t('hero.ctaViewCv')}</span>
            </button>

            <a
              href="/CV_Mubarake_Aderemou_Developpeur_Fullstack_Junior.pdf"
              download
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.18em] text-muted hover:text-accent py-2 transition-colors"
            >
              <Download size={13} />
              <span>{t('hero.ctaDownloadCv')}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
