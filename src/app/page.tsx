'use client';

import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { ProfileReveal } from '@/components/sections/ProfileReveal';
import { ProjectCarousel } from '@/components/sections/ProjectCarousel';
import { SceneStage } from '@/components/animations/SceneStage';

export default function Home() {
  return (
    <div className="relative">
      <div className="relative z-10">
        <Hero />
        <ProfileReveal />
        <ProjectCarousel />
        <About />
        <Contact />
      </div>
      {/* Montado após as seções para que os pins das filhas já existam ao medir os 5 atos */}
      <SceneStage />
    </div>
  );
}
