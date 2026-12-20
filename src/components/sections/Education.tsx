'use client';

import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EDUCATION_ITEMS } from '@/lib/data';
import { EDITORIAL_EASE, FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

export default function Education() {
  const { t } = useTranslation();

  return (
    <section
      id="education"
      className="relative bg-white text-graphite editorial-section border-t border-[#101114]/10"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow text-neutralInk">{t('education.eyebrow')}</p>
            </FadeUp>
          </div>
          <div className="lg:col-span-8">
            <MaskReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-editorial leading-none text-graphite">
                {t('education.title')}
              </h2>
            </MaskReveal>
          </div>
        </div>

        {/* Grille éditoriale structurée des diplômes et certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {EDUCATION_ITEMS.map((item, idx) => {
            const isCertification = item.type === 'certification';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className={`group flex flex-col justify-between p-7 sm:p-9 rounded-sm border transition-colors duration-300 ${
                  isCertification
                    ? 'bg-graphite text-white border-graphite'
                    : 'bg-ivory/70 text-graphite border-[#101114]/10 hover:border-electric/40'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] ${
                      isCertification ? 'text-electric-soft' : 'text-electric'
                    }`}
                  >
                    {isCertification ? <Award size={14} /> : <GraduationCap size={15} />}
                    <span>{t(`education.types.${item.type}`)}</span>
                  </span>
                  <span
                    className={`font-mono text-xs tracking-[0.14em] ${
                      isCertification ? 'text-white/55' : 'text-neutralInk'
                    }`}
                  >
                    {t(`${item.translationKey}.period`)}
                  </span>
                </div>

                <div className="mt-8">
                  <h3
                    className={`font-display text-2xl sm:text-[26px] font-semibold tracking-tight leading-snug ${
                      isCertification ? 'text-white' : 'text-graphite'
                    }`}
                  >
                    {t(`${item.translationKey}.title`)}
                  </h3>
                  <p
                    className={`mt-3 text-sm sm:text-base leading-relaxed ${
                      isCertification ? 'text-white/70' : 'text-neutralInk-dark'
                    }`}
                  >
                    {t(`${item.translationKey}.institution`)}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
