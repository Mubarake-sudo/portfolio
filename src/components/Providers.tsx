'use client';

import { MotionConfig } from 'framer-motion';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';

interface ProvidersProps {
  children: React.ReactNode;
}

// Regroupe la configuration i18n et le respect global de prefers-reduced-motion pour Framer Motion
export default function Providers({ children }: ProvidersProps) {
  return (
    <MotionConfig reducedMotion="user">
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    </MotionConfig>
  );
}
