'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Smartphone, Server } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PROJECTS } from '@/lib/data';
import type { Project } from '@/types';
import { EDITORIAL_EASE, FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

type PlatformFilter = 'all' | 'web' | 'mobile';

// Visuel éditorial propre pour les projets sans capture d'écran (sans inventer de fausses images)
function EditorialPlaceholder({ project }: { project: Project }) {
  const isMobile = project.platform === 'mobile';

  return (
    <div className="relative h-full w-full bg-graphite text-white p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-electric/20 blur-3xl"
      />
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
          {project.index} — {isMobile ? 'MOBILE APP' : 'WEB ARCHITECTURE'}
        </span>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-electric">
          {isMobile ? <Smartphone size={16} /> : <Server size={16} />}
        </span>
      </div>

      <div className="my-auto py-6">
        <p className="font-display text-2xl sm:text-3xl font-semibold tracking-editorial leading-tight text-white">
          {project.title}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full border border-white/15 text-white/75"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-electric via-white/20 to-transparent" />
    </div>
  );
}

// Mise en scène grand format asymétrique pour les projets professionnels (sur fond Graphite)
function ProfessionalProjectRow({
  project,
  reversed,
}: {
  project: Project;
  reversed: boolean;
}) {
  const { t } = useTranslation();

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12 sm:py-16 border-t border-white/10"
    >
      {/* Visuel grand format */}
      <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor={t('projects.cursorView')}
          className="group block relative aspect-[16/10] overflow-hidden rounded-sm border border-white/12 bg-graphite-soft"
        >
          {project.image && (
            <img
              src={project.image}
              alt={t(`${project.translationKey}.imageAlt`)}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/45 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500"
          />
          <span className="absolute top-4 left-4 rounded-full bg-graphite/80 backdrop-blur-sm border border-white/15 px-3 py-1 font-mono text-[11px] text-white/80">
            {project.index}
          </span>
        </a>
      </div>

      {/* Fiche éditoriale */}
      <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-electric">
          {t(`${project.translationKey}.category`)}
        </p>

        <h3 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-editorial leading-[1.05] text-white">
          {project.title}
        </h3>

        <p className="mt-5 text-base text-white/70 leading-relaxed">
          {t(`${project.translationKey}.description`)}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full border border-white/12 font-mono text-[11px] text-white/75"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.demo && (
          <div className="mt-8">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-electric hover:bg-electric"
            >
              <span>{t('projects.visitSite')}</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

// Carte de la galerie asymétrique (sur fond Ivoire)
function AcademicProjectCard({
  project,
  wide,
}: {
  project: Project;
  wide: boolean;
}) {
  const { t } = useTranslation();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className={`group flex flex-col justify-between bg-white border border-[#101114]/10 rounded-sm overflow-hidden transition-colors duration-300 hover:border-electric/50 ${
        wide ? 'md:col-span-7' : 'md:col-span-5'
      }`}
    >
      {/* Zone média */}
      <div
        data-cursor={project.demo ? t('projects.cursorView') : undefined}
        className={`relative overflow-hidden border-b border-[#101114]/8 ${
          wide ? 'aspect-[16/10]' : 'aspect-[16/11]'
        }`}
      >
        {project.image ? (
          project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full w-full"
            >
              <img
                src={project.image}
                alt={t(`${project.translationKey}.imageAlt`)}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
              />
            </a>
          ) : (
            <img
              src={project.image}
              alt={t(`${project.translationKey}.imageAlt`)}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
            />
          )
        ) : (
          <EditorialPlaceholder project={project} />
        )}

        <span className="absolute top-3.5 left-3.5 rounded-full bg-graphite/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-white">
          {project.index}
        </span>
      </div>

      {/* Corps de carte */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutralInk">
            {t(`${project.translationKey}.category`)}
          </p>

          <div className="mt-2 flex items-start justify-between gap-4">
            <h4 className="font-display text-2xl font-semibold tracking-tight text-graphite group-hover:text-electric transition-colors">
              {project.title}
            </h4>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('projects.openProject')} — ${project.title}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#101114]/15 text-graphite transition-all duration-300 group-hover:border-electric group-hover:bg-electric group-hover:text-white"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>

          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-neutralInk-dark">
            {t(`${project.translationKey}.description`)}
          </p>
        </div>

        <div className="pt-4 border-t border-[#101114]/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-ivory font-mono text-[10px] uppercase tracking-[0.1em] text-graphite/80"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.16em] text-electric font-medium"
            >
              <span>{t('projects.openProject')}</span>
              <ArrowUpRight size={13} />
            </a>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutralInk">
              {t('projects.privateDemo')}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<PlatformFilter>('all');

  const professionalProjects = PROJECTS.filter((p) => p.kind === 'professional');
  const academicProjects = PROJECTS.filter((p) => p.kind === 'academic');
  const filteredAcademic =
    filter === 'all'
      ? academicProjects
      : academicProjects.filter((p) => p.platform === filter);

  return (
    <section id="projects" className="relative">
      {/* ─── PARTIE 1 : PROJETS PROFESSIONNELS (Graphite #101114) ─── */}
      <div className="bg-graphite text-white editorial-grain editorial-section">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-4">
              <FadeUp>
                <p className="section-eyebrow text-white/50">{t('projects.eyebrow')}</p>
              </FadeUp>
            </div>
            <div className="lg:col-span-8">
              <MaskReveal>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-editorial leading-none text-white">
                  {t('projects.title')}
                </h2>
              </MaskReveal>
              <FadeUp delay={0.1}>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
                    {t('projects.professionalLabel')}
                  </span>
                  <span className="text-sm text-white/55">
                    {t('projects.professionalSubtitle')}
                  </span>
                </div>
              </FadeUp>
            </div>
          </div>

          <div>
            {professionalProjects.map((project, idx) => (
              <ProfessionalProjectRow
                key={project.id}
                project={project}
                reversed={idx % 2 === 1}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ─── PARTIE 2 : PROJETS ACADÉMIQUES & PERSONNELS (Ivoire #F2F0EA) ─── */}
      <div className="bg-ivory text-graphite editorial-grain-light editorial-section border-t border-[#101114]/10">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
                {t('projects.academicLabel')}
              </p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-editorial text-graphite">
                {t('projects.academicSubtitle')}
              </h3>
            </div>

            {/* Filtre Web / Mobile discret */}
            <div
              role="group"
              aria-label="Filtrer les projets"
              className="inline-flex items-center gap-1 rounded-full border border-[#101114]/15 bg-white p-1 self-start md:self-auto"
            >
              {(['all', 'web', 'mobile'] as const).map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'bg-graphite text-white'
                        : 'text-graphite/60 hover:text-graphite'
                    }`}
                  >
                    {t(`projects.filters.${key}`)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grille asymétrique 12 colonnes (7/5 puis 5/7) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredAcademic.map((project, idx) => {
                const row = Math.floor(idx / 2);
                const isFirstInRow = idx % 2 === 0;
                const wide = row % 2 === 0 ? isFirstInRow : !isFirstInRow;
                return (
                  <AcademicProjectCard
                    key={project.id}
                    project={project}
                    wide={filteredAcademic.length === 1 ? true : wide}
                  />
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
