'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, FileText, MapPin, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EDITORIAL_EASE, MaskReveal } from '@/components/ui/MotionPrimitives';

export default function Hero() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [showCvModal, setShowCvModal] = useState(false);

  // Parallaxe douce sur le portrait éditorial lors du défilement initial
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen bg-graphite text-white editorial-grain flex flex-col justify-between pt-28 sm:pt-32 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Lueur architecturale très discrète en arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-electric/[0.08] blur-[140px]"
      />

      <div className="editorial-container relative z-10 flex-1 flex flex-col justify-between gap-14 lg:gap-16">
        {/* Bandeau supérieur éditorial : index + localisation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10"
        >
          <span className="section-eyebrow text-white/50">{t('hero.eyebrow')}</span>

          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">
            <span className="h-1.5 w-1.5 rounded-full bg-electric" />
            <MapPin size={12} className="text-electric" />
            <span>{t('hero.location')}</span>
          </div>
        </motion.div>

        {/* Composition typographique monumentale asymétrique */}
        <div className="my-auto py-2">
          <div className="mb-4 sm:mb-6">
            <MaskReveal immediate delay={0.08}>
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-electric font-medium">
                {t('hero.role')}
              </p>
            </MaskReveal>
          </div>

          <h1 className="font-display font-bold uppercase tracking-editorial leading-[0.9] text-[clamp(2.9rem,9.8vw,8.5rem)] select-none">
            <MaskReveal immediate delay={0.14} duration={0.9}>
              <span className="block text-white">MUBARAKE</span>
            </MaskReveal>
            <MaskReveal immediate delay={0.24} duration={0.9}>
              <span className="block text-white sm:pl-[8%] lg:pl-[14%]">
                ADEREMOU<span className="text-electric">.</span>
              </span>
            </MaskReveal>
          </h1>
        </div>

        {/* Grille inférieure asymétrique : accroche & actions à gauche, portrait éditorial discret à droite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end pt-8 border-t border-white/10">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: EDITORIAL_EASE }}
              className="text-lg sm:text-xl lg:text-[22px] text-white/80 leading-[1.55] max-w-2xl font-normal"
            >
              {t('hero.tagline')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                data-cursor={t('projects.cursorView')}
                className="group inline-flex items-center gap-3 rounded-full bg-electric px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-electric-dark"
              >
                <span>{t('hero.ctaProjects')}</span>
                <ArrowDownRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>

              <button
                type="button"
                onClick={() => setShowCvModal(true)}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-white/90 transition-colors duration-300 hover:border-white hover:bg-white hover:text-graphite"
              >
                <FileText size={15} />
                <span>{t('hero.ctaViewCv')}</span>
              </button>

              <a
                href="/CV_Mubarake_Aderemou_Developpeur_Fullstack_Junior.pdf"
                download
                className="editorial-link ml-1 font-mono text-xs uppercase tracking-[0.18em] text-white/60 hover:text-white py-2 transition-colors"
              >
                <Download size={14} />
                <span>{t('hero.ctaDownloadCv')}</span>
              </a>
            </motion.div>
          </div>

          {/* Portrait réel discret dans un cadre éditorial secondaire */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.4, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <figure className="flex items-end gap-5">
              <div className="hidden sm:flex flex-col items-end justify-between self-stretch py-1 text-right">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                  {t('hero.portraitCaption')}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                  5.3600° N · 4.0083° W
                </span>
              </div>

              <div className="relative w-32 sm:w-40 lg:w-44 aspect-[4/5] overflow-hidden rounded-sm border border-white/15 bg-graphite-soft shrink-0">
                <motion.img
                  src="/portrait.jpg"
                  alt={t('hero.portraitAlt')}
                  style={{ y: portraitY, scale: portraitScale }}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/40 via-transparent to-transparent"
                />
              </div>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* Modale intégrée de consultation du CV PDF */}
      <AnimatePresence>
        {showCvModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setShowCvModal(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl h-[86vh] bg-graphite border border-white/15 rounded-lg overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/80">
                  {t('hero.cvModalTitle')}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="/CV_Mubarake_Aderemou_Developpeur_Fullstack_Junior.pdf"
                    download
                    className="inline-flex items-center gap-1.5 rounded-full bg-electric px-3.5 py-1.5 text-xs font-medium text-white hover:bg-electric-dark transition-colors"
                  >
                    <Download size={13} />
                    <span>PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowCvModal(false)}
                    aria-label={t('hero.cvClose')}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
              <iframe
                src="/CV_Mubarake_Aderemou_Developpeur_Fullstack_Junior.pdf"
                title={t('hero.cvModalTitle')}
                className="w-full flex-1 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
