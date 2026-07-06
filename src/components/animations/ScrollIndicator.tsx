'use client';

import { useGSAP } from '@gsap/react';
import { ChevronDown } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { useRef } from 'react';

export const ScrollIndicator = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Animação contínua das setas (chevrons)
      gsap.fromTo(
        '.chevron',
        { y: -8, opacity: 0 },
        {
          y: 10,
          opacity: 1,
          duration: 0.6,
          repeat: -1,
          ease: 'power2.inOut',
          yoyo: true, // Faz a animação ir e voltar
          stagger: { each: 0.15, from: 'start' },
        },
      );

    // 2. O Controle de Ciclo de Vida: Morre no final do About
    gsap.to(containerRef.current, {
      autoAlpha: 0, // Usa autoAlpha para gerenciar opacity e visibility
      pointerEvents: 'none',
      scrollTrigger: {
        trigger: 'main > :first-child', // Gatilho é a primeira seção (Hero)
        start: 'bottom center', // Começa a animação quando o final da Hero passa do centro da tela
        toggleActions: 'play none none reverse', // Anima ao sair, reverte ao voltar
        // scrub: false, // Removemos o scrub para uma animação de toggle mais direta
      },
    });
  },
  { scope: containerRef },
);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[900] flex items-center gap-4 bg-slate-950/80 border border-white/10 px-6 py-3 rounded-full backdrop-blur-md shadow-2xl pointer-events-none"
    >
      <span className="text-xs font-mono tracking-[0.3em] text-slate-400 uppercase">
        SYS_SCROLL // EXPLORE
      </span>

      {/* Animação de Chevrons para Mobile-First */}
      <div className="flex flex-col -space-y-4">
        <ChevronDown className="chevron text-orange-500" size={24} strokeWidth={1.5} />
        <ChevronDown className="chevron text-orange-500" size={24} strokeWidth={1.5} />
        <ChevronDown className="chevron text-orange-500" size={24} strokeWidth={1.5} />
      </div>
    </div>
  );
};