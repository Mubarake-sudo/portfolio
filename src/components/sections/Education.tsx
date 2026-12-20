'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { EDUCATION_ITEMS } from '@/lib/data';
import { EDITORIAL_EASE, FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

export default function Education() {
  const { t } = useTranslation();

  return (
    <section id="education" className="relative bg-canvas text-ink editorial-section">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow">{t('education.eyebrow')}</p>
            </FadeUp>
          </div>
          <div className="lg:col-span-8">
            <MaskReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-condensed leading-none text-accent">
                {t('education.title')}
              </h2>
            </MaskReveal>
          </div>
        </div>

        {/* Grille monochrome uniforme sur surface #202020 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: EDITORIAL_EASE }}
              className="flex flex-col justify-between p-7 sm:p-8 bg-surface border border-white/10 hover:border-white/25 transition-colors duration-300"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {t(`education.types.${item.type}`)}
                </span>
                <span className="font-mono text-xs tracking-[0.14em] text-muted">
                  {t(`${item.translationKey}.period`)}
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-condensed text-accent leading-tight">
                  {t(`${item.translationKey}.title`)}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {t(`${item.translationKey}.institution`)}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
