import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';

// Polices chargées via next/font pour éviter tout flash typographique (FOUT)
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

// Métadonnées globales pour le référencement (SEO) et le partage social
export const metadata: Metadata = {
  title: 'Mubarake Aderemou — Développeur Full Stack',
  description:
    'Portfolio de Mubarake Aderemou, Développeur Full Stack basé à Abidjan, Côte d’Ivoire. Applications web et mobiles, projets professionnels et parcours technique.',
  keywords: [
    'Mubarake Aderemou',
    'Développeur Full Stack',
    'Full Stack Developer',
    'Abidjan',
    'Côte d’Ivoire',
    'Next.js',
    'Laravel',
    'Flutter',
    'Portfolio',
  ],
  authors: [{ name: 'Mubarake Aderemou' }],
  creator: 'Mubarake Aderemou',
  metadataBase: new URL('https://portfolio-khaki-iota-91.vercel.app/'),
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://portfolio-khaki-iota-91.vercel.app/',
    title: 'Mubarake Aderemou — Développeur Full Stack',
    description:
      'Je conçois et développe des applications web et mobiles en transformant des idées en solutions numériques concrètes.',
    siteName: 'Mubarake Aderemou',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mubarake Aderemou — Développeur Full Stack',
    description: 'Développeur Full Stack basé à Abidjan, Côte d’Ivoire.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#101114',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-graphite text-white font-sans antialiased overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
