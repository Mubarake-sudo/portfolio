'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { EXPERIENCES } from '@/lib/data';
import { EDITORIAL_EASE, FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="relative bg-canvas text-ink editorial-section">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow">{t('experience.eyebrow')}</p>
            </FadeUp>
          </div>
          <div className="lg:col-span-8">
            <MaskReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-condensed leading-none text-accent">
                {t('experience.title')}
              </h2>
            </MaskReveal>
          </div>
        </div>

        {/* Liste éditoriale monochrome */}
        <div className="border-t border-white/10 divide-y divide-white/10">
          {EXPERIENCES.map((exp, idx) => {
            const missionsRaw = t(`${exp.translationKey}.missions`, {
              returnObjects: true,
            });
            const missions = Array.isArray(missionsRaw) ? (missionsRaw as string[]) : [];

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.07, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 sm:py-12 items-start"
              >
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="text-accent">_{exp.index}.</span>
                    <span className="text-muted">{t(`${exp.translationKey}.period`)}</span>
                  </div>

                  {exp.current && (
                    <span className="self-start border border-white/25 bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      {t('experience.currentBadge')}
                    </span>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-condensed text-accent leading-none">
                      {exp.company}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                      {t(`${exp.translationKey}.department`)}
                    </span>
                  </div>

                  <p className="mt-3 text-base sm:text-lg font-medium text-ink">
                    {t(`${exp.translationKey}.role`)}
                  </p>

                  {missions.length > 0 ? (
                    <ul className="mt-5 space-y-2.5">
                      {missions.map((mission, mIdx) => (
                        <li
                          key={mIdx}
                          className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-3 shrink-0 bg-ink/50"
                          />
                          <span>{mission}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 text-sm text-muted italic">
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
