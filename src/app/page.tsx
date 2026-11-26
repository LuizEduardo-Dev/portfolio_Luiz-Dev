'use client';

import dynamic from 'next/dynamic';
import { Hero } from '@/components/sections/Hero';
import { ProfileReveal } from '@/components/sections/ProfileReveal';
import { SceneStage } from '@/components/animations/SceneStage';

// Seções abaixo da dobra carregadas sob demanda (code-splitting) mantendo SSR para SEO.
const ProjectCarousel = dynamic(
  () => import('@/components/sections/ProjectCarousel').then((m) => m.ProjectCarousel),
  { ssr: true },
);
const About = dynamic(
  () => import('@/components/sections/About').then((m) => m.About),
  { ssr: true },
);
const Contact = dynamic(
  () => import('@/components/sections/Contact').then((m) => m.Contact),
  { ssr: true },
);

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
      {/* Montado após as seções para medir os 5 atos e gerir retorno de rota */}
      <SceneStage />
    </div>
  );
}
