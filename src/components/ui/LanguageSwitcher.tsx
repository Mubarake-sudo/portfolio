'use client';

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface LanguageSwitcherProps {
  lightSurface?: boolean;
}

// Sélecteur bilingue FR / EN minimaliste aligné avec la charte éditoriale
export default function LanguageSwitcher({ lightSurface = false }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();
  const current = i18n.language?.startsWith('en') ? 'en' : 'fr';

  useEffect(() => {
    document.documentElement.lang = current;
  }, [current]);

  const setLanguage = (lang: 'fr' | 'en') => {
    if (lang !== current) {
      i18n.changeLanguage(lang);
    }
  };

  return (
    <div
      role="group"
      aria-label="Sélection de langue"
      className={`inline-flex items-center rounded-full border p-0.5 font-mono text-[11px] tracking-[0.14em] transition-colors duration-300 ${
        lightSurface
          ? 'border-[#101114]/15 bg-[#101114]/[0.03]'
          : 'border-white/15 bg-white/[0.04]'
      }`}
    >
      {(['fr', 'en'] as const).map((lang) => {
        const active = current === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full uppercase transition-colors duration-200 ${
              active
                ? 'bg-electric text-white'
                : lightSurface
                  ? 'text-[#101114]/60 hover:text-[#101114]'
                  : 'text-white/60 hover:text-white'
            }`}
          >
            {lang}
          </button>
        );
      })}
    </div>
  );
}
