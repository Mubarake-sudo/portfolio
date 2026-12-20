'use client';

import { useTranslation } from 'react-i18next';
import { FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

export default function About() {
  const { t } = useTranslation();

  const metaItems = [
    { label: t('about.metaLocationLabel'), value: t('about.metaLocationValue') },
    { label: t('about.metaRoleLabel'), value: t('about.metaRoleValue') },
    { label: t('about.metaFocusLabel'), value: t('about.metaFocusValue') },
  ];

  return (
    <section id="about" className="relative bg-canvas text-ink editorial-section">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow">{t('about.eyebrow')}</p>
            </FadeUp>
          </div>

          <div className="lg:col-span-8">
            <MaskReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-condensed leading-[1.02] text-accent">
                {t('about.title')}
              </h2>
            </MaskReveal>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
              <FadeUp delay={0.08}>
                <p className="text-base sm:text-lg leading-relaxed text-ink">
                  {t('about.lead')}
                </p>
              </FadeUp>
              <FadeUp delay={0.14}>
                <p className="text-base sm:text-lg leading-relaxed text-muted">
                  {t('about.body')}
                </p>
              </FadeUp>
            </div>

            <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {metaItems.map((item, idx) => (
                <FadeUp key={item.label} delay={0.1 + idx * 0.06}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm sm:text-base font-medium text-ink">
                    {item.value}
                  </p>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
