import React from 'react';
import { ChevronRight } from 'lucide-react';
import ParticleBackground from '@/components/animations/ParticleBackground';
import { useLenis } from 'lenis/react';

interface HeroContentProps {
  forwardRef: React.Ref<HTMLDivElement>
}


export const HeroContent: React.FC<HeroContentProps>  = ({ forwardRef }) => {

  const lenis = useLenis();

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    // O Lenis navega suavemente até a seção, respeitando os pinos do GSAP!
    lenis?.scrollTo('#projects', { 
      offset: 0, 
      duration: 1.5, 
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) // Easing de precisão
    });
  };

  return (
    <div ref={forwardRef} className="hero-layer absolute inset-0 flex flex-col justify-between pt-20 pb-12 will-change-transform">
      <div className="absolute inset-0 pointer-events-none -z-10">
        <ParticleBackground />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 lg:block lg:px-12 w-full mt-10 md:mt-24">
        <h1 className="text-4xl md:text-7xl font-anton uppercase text-white">Engenharia de Software <br/><span className="text-orange-500">Multitenant</span></h1>
        <p className="mt-8 max-w-xl text-lg text-zinc-400 font-mono">Sistemas escaláveis e interfaces de alta performance.</p>
     <button 
      onClick={handleScrollToProjects}
      className="mt-12 inline-flex items-center h-12 rounded-full pl-6 pr-4 bg-orange-600 hover:bg-orange-500 text-white font-bold transition-all hover:scale-105 cursor-pointer shadow-[0_0_20px_rgba(249,115,22,0.4)]"
    >
      <span>Ver Arquiteturas</span> 
      <ChevronRight className="ml-1 size-5" />
    </button>
      </div>

      {/* O Marquee das tecnologias vai aqui também */}
    </div>
  );
};