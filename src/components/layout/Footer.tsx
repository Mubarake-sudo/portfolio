'use client';

import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SOCIAL_LINKS } from '@/lib/data';

export default function Footer() {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-graphite text-white border-t border-white/10">
      <div className="editorial-container py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-10 border-b border-white/10">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-editorial">
              MUBARAKE ADEREMOU
            </p>
            <p className="mt-2 text-sm text-white/55">{t('footer.role')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target={link.platform === 'Email' ? undefined : '_blank'}
                rel={link.platform === 'Email' ? undefined : 'noopener noreferrer'}
                className="editorial-link font-mono text-xs uppercase tracking-[0.18em] text-white/70 hover:text-white transition-colors"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45 font-mono">
          <p>
            © {new Date().getFullYear()} Mubarake Aderemou. {t('footer.rights')}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 uppercase tracking-[0.18em] text-white/65 hover:text-electric transition-colors"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
