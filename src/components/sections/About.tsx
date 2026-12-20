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
    <section
      id="about"
      className="relative bg-ivory text-graphite editorial-grain-light editorial-section border-t border-[#101114]/10"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Colonne gauche : repère éditorial */}
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow text-neutralInk">{t('about.eyebrow')}</p>
            </FadeUp>
          </div>

          {/* Colonne droite : déclaration éditoriale + texte humain et concis */}
          <div className="lg:col-span-8">
            <MaskReveal>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-editorial leading-[1.05] text-graphite">
                {t('about.title')}
              </h2>
            </MaskReveal>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
              <FadeUp delay={0.1}>
                <p className="text-base sm:text-lg leading-relaxed text-graphite font-medium">
                  {t('about.lead')}
                </p>
              </FadeUp>
              <FadeUp delay={0.18}>
                <p className="text-base sm:text-lg leading-relaxed text-neutralInk-dark">
                  {t('about.body')}
                </p>
              </FadeUp>
            </div>

            {/* Ligne de métadonnées sobres */}
            <div className="mt-14 pt-8 border-t border-[#101114]/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {metaItems.map((item, idx) => (
                <FadeUp key={item.label} delay={0.12 + idx * 0.08}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutralInk">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm sm:text-base font-medium text-graphite">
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
