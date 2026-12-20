'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NAV_ITEMS } from '@/lib/data';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

// Sections dont le fond est clair pour adapter automatiquement le contraste de la barre fixe
const LIGHT_SECTIONS = new Set(['about', 'skills', 'experience', 'education']);

export default function Navbar() {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id), 'contact'];

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const offset = y + 180;
      let current = 'hero';
      for (const id of sectionIds) {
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

  // Bloque le scroll de la page lorsque le menu mobile plein écran est ouvert
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const isLightSurface = scrolled && LIGHT_SECTIONS.has(activeSection) && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          !scrolled
            ? 'bg-transparent border-b border-transparent'
            : isLightSurface
              ? 'bg-ivory/90 backdrop-blur-md border-b border-[#101114]/10 text-graphite'
              : 'bg-graphite/88 backdrop-blur-md border-b border-white/10 text-white'
        }`}
      >
        <div className="editorial-container">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Monogramme éditorial */}
            <button
              type="button"
              onClick={() => scrollTo('#hero')}
              className={`group flex items-center gap-3 font-display text-sm sm:text-base font-semibold tracking-tight transition-colors ${
                isLightSurface ? 'text-graphite' : 'text-white'
              }`}
              aria-label="Mubarake Aderemou — Accueil"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current text-xs font-mono tracking-wider transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white">
                MA
              </span>
              <span className="hidden sm:inline tracking-[-0.02em]">
                Mubarake Aderemou
              </span>
            </button>

            {/* Navigation desktop avec indicateur actif animé */}
            <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.href)}
                    className={`relative px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? isLightSurface
                          ? 'text-graphite'
                          : 'text-white'
                        : isLightSurface
                          ? 'text-graphite/55 hover:text-graphite'
                          : 'text-white/55 hover:text-white'
                    }`}
                  >
                    {t(item.translationKey)}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="absolute left-4 right-4 bottom-0.5 h-[2px] bg-electric"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Actions droite : langue + lien contact */}
            <div className="hidden lg:flex items-center gap-4">
              <LanguageSwitcher lightSurface={isLightSurface} />
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                  activeSection === 'contact'
                    ? 'bg-electric text-white'
                    : isLightSurface
                      ? 'bg-graphite text-white hover:bg-electric'
                      : 'bg-white text-graphite hover:bg-electric hover:text-white'
                }`}
              >
                <span>{t('nav.contact')}</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </div>

            {/* Contrôles mobiles */}
            <div className="flex lg:hidden items-center gap-3">
              <LanguageSwitcher lightSurface={isLightSurface} />
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? t('nav.close') : t('nav.menu')}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                  isLightSurface
                    ? 'border-[#101114]/15 text-graphite'
                    : 'border-white/15 text-white'
                }`}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu mobile plein écran éditorial */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 bg-graphite text-white pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col divide-y divide-white/10">
              {[...NAV_ITEMS, { id: 'contact', href: '#contact', translationKey: 'nav.contact' }].map(
                (item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.href)}
                    className="group flex items-baseline justify-between py-5 text-left"
                  >
                    <span className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white group-hover:text-electric transition-colors">
                      {t(item.translationKey)}
                    </span>
                    <span className="font-mono text-xs text-white/40">
                      0{idx + 2}
                    </span>
                  </button>
                )
              )}
            </nav>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em] text-white/50">
              <span>{t('hero.location')}</span>
              <a
                href="mailto:mubarake.aderemou@epitech.eu"
                className="text-electric hover:underline"
              >
                Email
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
