'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NAV_ITEMS } from '@/lib/data';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

interface NavbarProps {
  onOpenCv: () => void;
}

const DRAWER_SECTIONS = [
  ...NAV_ITEMS,
  { id: 'contact', href: '#contact', translationKey: 'nav.contact' },
];

const EXTERNAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Mubarake-sudo', external: true },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mubarake-aderemou-25a05a417/',
    external: true,
  },
  { label: 'Email', href: 'mailto:mubarake.aderemou@epitech.eu', external: false },
];

export default function Navbar({ onOpenCv }: NavbarProps) {
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  // Détection de la section active au scroll
  useEffect(() => {
    const ids = ['hero', ...DRAWER_SECTIONS.map((s) => s.id)];

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const offset = y + 200;
      let current = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && offset >= el.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloque le scroll et écoute la touche Échap lorsque le panneau latéral est ouvert
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    if (drawerOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    setDrawerOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCvClick = () => {
    setDrawerOpen(false);
    onOpenCv();
  };

  return (
    <>
      {/* En-tête fixe minimaliste */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-canvas/90 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="editorial-container">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <button
              type="button"
              onClick={() => scrollTo('#hero')}
              className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.08em] text-accent hover:opacity-80 transition-opacity"
              aria-label="Mubarake Aderemou — Accueil"
            >
              M.A
            </button>

            <div className="flex items-center gap-3 sm:gap-4">
              <LanguageSwitcher />

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-expanded={drawerOpen}
                aria-controls="side-navigation-drawer"
                aria-label={t('nav.menu')}
                className="group inline-flex items-center gap-3 border border-white/15 bg-surface px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <span>{t('nav.menu')}</span>
                <span className="flex flex-col gap-1" aria-hidden="true">
                  <span className="block h-px w-4 bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span className="block h-px w-3 bg-current ml-auto transition-transform duration-300 group-hover:-translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Panneau latéral coulissant (fond anthracite #292929) */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Overlay sombre cliquable pour fermer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-[2px]"
            />

            <motion.aside
              id="side-navigation-drawer"
              aria-label="Navigation latérale"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-drawer text-ink border-l border-white/10 flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
            >
              {/* Haut du panneau : titre + bouton fermer */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    {t('nav.navigationLabel')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label={t('nav.close')}
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-ink hover:border-accent hover:text-accent transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Liens vers les sections */}
                <nav className="mt-6 flex flex-col divide-y divide-white/10">
                  {DRAWER_SECTIONS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.08 + idx * 0.04,
                          ease: EDITORIAL_EASE,
                        }}
                        onClick={() => scrollTo(item.href)}
                        className="group flex items-baseline justify-between py-4 text-left"
                      >
                        <span
                          className={`font-display text-3xl sm:text-4xl uppercase tracking-condensed transition-all duration-200 group-hover:translate-x-2 group-hover:text-accent ${
                            isActive ? 'text-accent' : 'text-ink/80'
                          }`}
                        >
                          {t(item.translationKey)}
                        </span>
                        <span
                          className={`font-mono text-xs ${
                            isActive ? 'text-accent' : 'text-muted'
                          }`}
                        >
                          0{idx + 2}
                        </span>
                      </motion.button>
                    );
                  })}
                </nav>
              </div>

              {/* Bas du panneau : GitHub, LinkedIn, Email et accès au CV */}
              <div className="pt-8 mt-8 border-t border-white/10 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">
                    {t('nav.linksLabel')}
                  </p>
                  <div className="flex flex-col gap-3">
                    {EXTERNAL_LINKS.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="group flex items-center justify-between text-sm text-ink/85 hover:text-accent transition-colors"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={15}
                          className="text-muted transition-transform duration-200 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    ))}

                    <button
                      type="button"
                      onClick={handleCvClick}
                      className="group flex items-center justify-between text-sm text-ink/85 hover:text-accent transition-colors text-left"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileText size={14} className="text-muted group-hover:text-accent" />
                        <span>{t('nav.resume')}</span>
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="text-muted transition-transform duration-200 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {t('hero.location')}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
