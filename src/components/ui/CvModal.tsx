'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

// Modale PDF réutilisable depuis le Hero et le panneau latéral de navigation
export default function CvModal({ open, onClose }: CvModalProps) {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-[86vh] bg-surface border border-white/15 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink">
                {t('hero.cvModalTitle')}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="/CV_Mubarake_Aderemou_Developpeur_Fullstack_Junior.pdf"
                  download
                  className="inline-flex items-center gap-1.5 bg-accent text-canvas px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] hover:opacity-85 transition-opacity"
                >
                  <Download size={13} />
                  <span>PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('hero.cvClose')}
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <iframe
              src="/CV_Mubarake_Aderemou_Developpeur_Fullstack_Junior.pdf"
              title={t('hero.cvModalTitle')}
              className="w-full flex-1 bg-white"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
