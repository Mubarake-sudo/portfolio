'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CvModal from '@/components/ui/CvModal';
import { ScrollProgress } from '@/components/ui/MotionPrimitives';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Contact from '@/components/sections/Contact';

// Assemblage uniforme Dark Minimalist Editorial (#0A0A0A)
export default function HomePage() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <>
      <ScrollProgress />
      <Navbar onOpenCv={() => setCvModalOpen(true)} />

      <main className="relative bg-canvas">
        <Hero onOpenCv={() => setCvModalOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </>
  );
}
