'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SKILL_GROUPS } from '@/lib/data';
import { EDITORIAL_EASE, FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

// Correspondance exacte vers les logos officiels Devicon (couleurs officielles, taille uniforme)
const TECH_ICON_MAP: Record<string, { slug: string; variant: string; invert?: boolean }> = {
  HTML: { slug: 'html5', variant: 'original' },
  CSS: { slug: 'css3', variant: 'original' },
  JavaScript: { slug: 'javascript', variant: 'original' },
  TypeScript: { slug: 'typescript', variant: 'original' },
  React: { slug: 'react', variant: 'original' },
  'Vue.js': { slug: 'vuejs', variant: 'original' },
  'Tailwind CSS': { slug: 'tailwindcss', variant: 'original' },
  Bootstrap: { slug: 'bootstrap', variant: 'original' },
  PHP: { slug: 'php', variant: 'original' },
  Laravel: { slug: 'laravel', variant: 'original' },
  Python: { slug: 'python', variant: 'original' },
  Django: { slug: 'django', variant: 'plain', invert: true },
  Flask: { slug: 'flask', variant: 'original', invert: true },
  'Node.js': { slug: 'nodejs', variant: 'original' },
  NestJS: { slug: 'nestjs', variant: 'original' },
  Flutter: { slug: 'flutter', variant: 'original' },
  Dart: { slug: 'dart', variant: 'original' },
  MySQL: { slug: 'mysql', variant: 'original' },
  MongoDB: { slug: 'mongodb', variant: 'original' },
  PostgreSQL: { slug: 'postgresql', variant: 'original' },
  Git: { slug: 'git', variant: 'original' },
  GitHub: { slug: 'github', variant: 'original', invert: true },
};

function TechItem({ name }: { name: string }) {
  const icon = TECH_ICON_MAP[name];
  const src = icon
    ? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon.slug}/${icon.slug}-${icon.variant}.svg`
    : null;

  return (
    <div className="flex items-center gap-3.5 py-2.5 px-3 border border-transparent hover:border-white/10 hover:bg-surface/60 transition-colors duration-200">
      <div className="w-7 h-7 flex items-center justify-center shrink-0">
        {src ? (
          <img
            src={src}
            alt={name}
            width={26}
            height={26}
            loading="lazy"
            className={`w-6 h-6 object-contain ${icon?.invert ? 'invert opacity-90' : ''}`}
          />
        ) : (
          <span className="font-mono text-xs text-muted">{name.slice(0, 2)}</span>
        )}
      </div>
      <span className="text-sm sm:text-base font-medium text-ink tracking-tight">
        {name}
      </span>
    </div>
  );
}

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="relative bg-canvas text-ink editorial-section">
      <div className="editorial-container">
        {/* En-tête de section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow">{t('skills.eyebrow')}</p>
            </FadeUp>
          </div>
          <div className="lg:col-span-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <MaskReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-condensed text-accent leading-none">
                {t('skills.title')}
              </h2>
            </MaskReveal>
            <FadeUp delay={0.1}>
              <p className="text-sm text-muted max-w-sm leading-relaxed">
                {t('skills.subtitle')}
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Grandes catégories condensées à gauche, logos + noms alignés à droite */}
        <div className="border-t border-white/10 divide-y divide-white/10">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 sm:py-12 items-start"
            >
              <div className="lg:col-span-4">
                <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold uppercase tracking-condensed text-ink/75 leading-none">
                  {t(`skills.categories.${group.id}`)}
                </h3>
              </div>

              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-2">
                {group.items.map((tech) => (
                  <TechItem key={tech} name={tech} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
