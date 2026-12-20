'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Server, Smartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PROJECTS } from '@/lib/data';
import type { Project } from '@/types';
import { EDITORIAL_EASE, FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

// Visuel éditorial monochrome sobre pour les projets sans capture d'écran
function ProjectTextPlaceholder({ project }: { project: Project }) {
  const isMobile = project.platform === 'mobile';

  return (
    <div className="h-full w-full bg-canvas p-6 sm:p-8 flex flex-col justify-between border-b border-white/10">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {project.index} · {isMobile ? 'MOBILE APP' : 'WEB SYSTEM'}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-ink">
          {isMobile ? <Smartphone size={15} /> : <Server size={15} />}
        </span>
      </div>

      <div className="my-auto py-8">
        <p className="font-display text-3xl font-semibold uppercase tracking-condensed text-accent leading-none">
          {project.title}
        </p>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          {project.technologies.join(' · ')}
        </p>
      </div>

      <div className="h-px w-full bg-white/15" />
    </div>
  );
}

// Panneau d'aperçu sticky affiché à droite sur desktop
function ProjectPreviewPanel({ project }: { project: Project }) {
  const { t } = useTranslation();

  return (
    <div className="bg-surface border border-white/10 overflow-hidden">
      <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          {t('projects.previewLabel')} — {project.index}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
          {project.kind === 'professional'
            ? t('projects.proTag')
            : t('projects.academicTag')}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
        >
          {/* Capture réelle ou cadre éditorial monochrome */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas border-b border-white/10">
            {project.image ? (
              <img
                src={project.image}
                alt={t(`${project.translationKey}.imageAlt`)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <ProjectTextPlaceholder project={project} />
            )}
          </div>

          {/* Détails du projet sélectionné */}
          <div className="p-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {t(`${project.translationKey}.category`)}
            </p>

            <h3 className="font-display text-3xl font-semibold uppercase tracking-condensed text-accent leading-none">
              {project.title}
            </h3>

            <p className="text-sm text-ink/80 leading-relaxed">
              {t(`${project.translationKey}.description`)}
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 border border-white/10 bg-canvas font-mono text-[10px] uppercase tracking-[0.14em] text-ink/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-accent text-canvas px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] hover:opacity-85 transition-opacity"
                >
                  <span>{t('projects.visitSite')}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {t('projects.privateDemo')}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Ligne de la liste verticale de projets
function ProjectListRow({
  project,
  isActive,
  isMobileExpanded,
  onHover,
  onSelectMobile,
}: {
  project: Project;
  isActive: boolean;
  isMobileExpanded: boolean;
  onHover: () => void;
  onSelectMobile: () => void;
}) {
  const { t } = useTranslation();

  return (
    <div
      onMouseEnter={onHover}
      onFocus={onHover}
      className="border-b border-white/10"
    >
      {/* Version desktop : clic ouvre le site si demo disponible, sinon sélectionne dans l'aperçu */}
      <div className="hidden lg:block">
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-baseline justify-between gap-6 py-7 transition-colors"
          >
            <div className="flex items-baseline gap-6 min-w-0">
              <span
                className={`font-mono text-xs transition-colors ${
                  isActive ? 'text-accent' : 'text-muted'
                }`}
              >
                _{project.index}.
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h4
                    className={`font-display text-4xl xl:text-[46px] font-semibold uppercase tracking-condensed leading-none transition-all duration-300 ${
                      isActive
                        ? 'text-accent translate-x-2'
                        : 'text-ink/75 group-hover:text-accent group-hover:translate-x-2'
                    }`}
                  >
                    {project.title}
                  </h4>
                  {project.kind === 'professional' && (
                    <span className="border border-white/25 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      {t('projects.proTag')}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={22}
              className={`shrink-0 transition-all duration-300 ${
                isActive
                  ? 'text-accent translate-x-0.5 -translate-y-0.5 opacity-100'
                  : 'text-muted opacity-40 group-hover:opacity-100 group-hover:text-accent'
              }`}
            />
          </a>
        ) : (
          <button
            type="button"
            onClick={onHover}
            className="group w-full text-left flex items-baseline justify-between gap-6 py-7 transition-colors"
          >
            <div className="flex items-baseline gap-6 min-w-0">
              <span
                className={`font-mono text-xs transition-colors ${
                  isActive ? 'text-accent' : 'text-muted'
                }`}
              >
                _{project.index}.
              </span>
              <div className="min-w-0">
                <h4
                  className={`font-display text-4xl xl:text-[46px] font-semibold uppercase tracking-condensed leading-none transition-all duration-300 ${
                    isActive
                      ? 'text-accent translate-x-2'
                      : 'text-ink/75 group-hover:text-accent group-hover:translate-x-2'
                  }`}
                >
                  {project.title}
                </h4>
                <p className="mt-2.5 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted shrink-0">
              {project.platform}
            </span>
          </button>
        )}
      </div>

      {/* Version mobile : ligne cliquable avec aperçu intégré en accordéon */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={onSelectMobile}
          aria-expanded={isMobileExpanded}
          className="w-full text-left flex items-baseline justify-between gap-4 py-6"
        >
          <div className="flex items-baseline gap-4 min-w-0">
            <span className="font-mono text-xs text-muted">_{project.index}.</span>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h4 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-condensed text-accent leading-none">
                  {project.title}
                </h4>
                {project.kind === 'professional' && (
                  <span className="border border-white/25 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                    {t('projects.proTag')}
                  </span>
                )}
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>
          <span className="font-mono text-sm text-muted shrink-0">
            {isMobileExpanded ? '−' : '+'}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isMobileExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="overflow-hidden pb-6"
            >
              <div className="bg-surface border border-white/10">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas border-b border-white/10">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={t(`${project.translationKey}.imageAlt`)}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <ProjectTextPlaceholder project={project} />
                  )}
                </div>
                <div className="p-5 space-y-3">
                  <p className="text-sm text-ink/80 leading-relaxed">
                    {t(`${project.translationKey}.description`)}
                  </p>
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-accent text-canvas px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
                    >
                      <span>{t('projects.visitSite')}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      {t('projects.privateDemo')}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(PROJECTS[0].id);

  const professionalProjects = PROJECTS.filter((p) => p.kind === 'professional');
  const academicProjects = PROJECTS.filter((p) => p.kind === 'academic');
  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <section id="projects" className="relative bg-canvas text-ink editorial-section">
      <div className="editorial-container">
        {/* En-tête de section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-18">
          <div className="lg:col-span-4">
            <FadeUp>
              <p className="section-eyebrow">{t('projects.eyebrow')}</p>
            </FadeUp>
          </div>
          <div className="lg:col-span-8">
            <MaskReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-condensed text-accent leading-none">
                {t('projects.title')}
              </h2>
            </MaskReveal>
          </div>
        </div>

        {/* Layout référence : liste numérotée à gauche, aperçu sticky à droite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Colonne gauche : liste verticale structurée */}
          <div className="lg:col-span-7">
            {/* Sous-groupe Projets professionnels */}
            <div className="pb-3 border-b border-white/20 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                {t('projects.professionalLabel')}
              </span>
              <span className="font-mono text-[11px] text-muted">01 — 02</span>
            </div>

            <div>
              {professionalProjects.map((project) => (
                <ProjectListRow
                  key={project.id}
                  project={project}
                  isActive={activeId === project.id}
                  isMobileExpanded={mobileOpenId === project.id}
                  onHover={() => setActiveId(project.id)}
                  onSelectMobile={() =>
                    setMobileOpenId((prev) => (prev === project.id ? null : project.id))
                  }
                />
              ))}
            </div>

            {/* Sous-groupe Projets académiques & personnels */}
            <div className="mt-14 pb-3 border-b border-white/15 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                {t('projects.academicLabel')}
              </span>
              <span className="font-mono text-[11px] text-muted">03 — 09</span>
            </div>

            <div>
              {academicProjects.map((project) => (
                <ProjectListRow
                  key={project.id}
                  project={project}
                  isActive={activeId === project.id}
                  isMobileExpanded={mobileOpenId === project.id}
                  onHover={() => setActiveId(project.id)}
                  onSelectMobile={() =>
                    setMobileOpenId((prev) => (prev === project.id ? null : project.id))
                  }
                />
              ))}
            </div>
          </div>

          {/* Colonne droite : aperçu visuel sticky (desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <ProjectPreviewPanel project={activeProject} />
          </div>
        </div>
      </div>
    </section>
  );
}
