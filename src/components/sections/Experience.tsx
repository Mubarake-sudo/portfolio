'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { EXPERIENCES } from '@/lib/data';
import { EDITORIAL_EASE, FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section
      id="experience"
      className="relative bg-ivory text-graphite editorial-grain-light editorial-section border-t border-[#101114]/12"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow text-neutralInk">{t('experience.eyebrow')}</p>
            </FadeUp>
          </div>
          <div className="lg:col-span-8">
            <MaskReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-editorial leading-none text-graphite">
                {t('experience.title')}
              </h2>
            </MaskReveal>
          </div>
        </div>

        {/* Timeline architecturale */}
        <div className="relative border-t border-[#101114]/12 divide-y divide-[#101114]/12">
          {EXPERIENCES.map((exp, idx) => {
            const missionsRaw = t(`${exp.translationKey}.missions`, {
              returnObjects: true,
            });
            const missions = Array.isArray(missionsRaw) ? (missionsRaw as string[]) : [];

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-10 sm:py-12 items-start"
              >
                {/* Colonne gauche : index + période + statut actuel */}
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-electric font-medium">
                      {exp.index}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-neutralInk">
                      {t(`${exp.translationKey}.period`)}
                    </span>
                  </div>

                  {exp.current && (
                    <span className="inline-flex items-center gap-2 self-start rounded-full bg-electric/10 border border-electric/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-electric font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                      {t('experience.currentBadge')}
                    </span>
                  )}
                </div>

                {/* Colonne droite : entreprise, rôle, pôle et missions réelles */}
                <div className="lg:col-span-8">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-graphite">
                      {exp.company}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-neutralInk-dark">
                      {t(`${exp.translationKey}.department`)}
                    </span>
                  </div>

                  <p className="mt-2 text-base sm:text-lg font-medium text-electric">
                    {t(`${exp.translationKey}.role`)}
                  </p>

                  {missions.length > 0 ? (
                    <ul className="mt-5 space-y-2.5">
                      {missions.map((mission, mIdx) => (
                        <li
                          key={mIdx}
                          className="flex items-start gap-3 text-sm sm:text-base text-neutralInk-dark leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-3 shrink-0 bg-electric"
                          />
                          <span>{mission}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 text-sm text-neutralInk italic">
                      {t('experience.pendingMissions')}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
