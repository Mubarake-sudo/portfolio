'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SKILL_GROUPS } from '@/lib/data';
import { EDITORIAL_EASE, FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section
      id="skills"
      className="relative bg-white text-graphite editorial-section border-t border-[#101114]/10"
    >
      <div className="editorial-container">
        {/* En-tête asymétrique */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow text-neutralInk">{t('skills.eyebrow')}</p>
            </FadeUp>
          </div>
          <div className="lg:col-span-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <MaskReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-editorial leading-none text-graphite">
                {t('skills.title')}
              </h2>
            </MaskReveal>
            <FadeUp delay={0.1}>
              <p className="text-sm sm:text-base text-neutralInk-dark max-w-md leading-relaxed">
                {t('skills.subtitle')}
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Matrice éditoriale par catégories (sans pourcentages ni niveaux inventés) */}
        <div className="border-t border-[#101114]/12 divide-y divide-[#101114]/12">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: groupIdx * 0.06, ease: EDITORIAL_EASE }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 py-8 sm:py-10 items-baseline transition-colors duration-300 hover:bg-ivory/50 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-sm"
            >
              <div className="lg:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-xs text-electric font-medium">
                  {group.index}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-graphite uppercase">
                  {t(`skills.categories.${group.id}`)}
                </h3>
              </div>

              <div className="lg:col-span-8 flex flex-wrap gap-2.5 sm:gap-3">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center px-4 py-2 rounded-full border border-[#101114]/14 bg-white text-sm font-medium text-graphite transition-all duration-200 hover:border-electric hover:text-electric"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
