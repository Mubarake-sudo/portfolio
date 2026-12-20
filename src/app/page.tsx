// Ce composant s'exécute côté client car il gère l'état d'affichage du splash screen
'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/3d/ParticleBackground';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import TechStack from '@/components/sections/TechStack';
import FiberTransition from '@/components/sections/FiberTransition';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';
import LoadingScreen from '@/components/ui/LoadingScreen';

export default function HomePage() {
  // loading contrôle la visibilité de la page principale pendant l'animation d'introduction
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Écran d'accueil animé qui masque la page le temps que les polices et scripts s'initialisent */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {/* 
        Le contenu principal reste dans le DOM avec opacity: 0 pendant le chargement.
        Cela permet au navigateur de calculer le layout à l'avance et d'éviter un saut visuel.
        pointerEvents est désactivé pour empêcher les clics accidentels à travers l'écran de chargement.
      */}
      <main
        className="relative min-h-screen"
        style={{
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.5s ease-in',
          pointerEvents: loading ? 'none' : 'auto',
        }}
      >
        {/* Fond 3D de particules interactives qui réagit aux mouvements du curseur */}
        <ParticleBackground />

        {/* Barre de navigation fixée en haut avec changement de langue et de thème */}
        <Navbar />

        {/* Sections du portfolio affichées dans l'ordre de présentation */}
        <Hero />
        <About />
        <Skills />
        <TechStack />
        {/* Séparateur visuel animé pour faire la transition entre les technos et les projets */}
        <FiberTransition />
        <Projects />
        <Experience />
        <Contact />

        {/* Pied de page avec mentions légales et raccourcis de contact */}
        <Footer />
      </main>
    </>
  );
}
