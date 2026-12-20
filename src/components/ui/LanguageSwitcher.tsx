'use client';

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Sélecteur FR / EN strictement monochrome
export default function LanguageSwitcher() {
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
      className="inline-flex items-center rounded-sm border border-white/10 bg-surface p-0.5 font-mono text-[11px] tracking-[0.14em]"
    >
      {(['fr', 'en'] as const).map((lang) => {
        const active = current === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={active}
            className={`px-2.5 py-1 uppercase transition-colors duration-200 ${
              active
                ? 'bg-accent text-canvas font-medium'
                : 'text-muted hover:text-ink'
            }`}
          >
            {lang}
          </button>
        );
      })}
    </div>
  );
}
