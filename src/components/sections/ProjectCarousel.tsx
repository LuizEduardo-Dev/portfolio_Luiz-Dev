'use client';

import React, { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import PROJECTS from '@/lib/constants';
import { useLanguage } from '@/context/LanguageContext';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from '../ui/SectionHeader';
import { Project } from '@/types/project'; 

export const ProjectCarousel: React.FC = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { lang, t } = useLanguage();

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".spatial-card");
    const totalCards = cards.length;

    if (totalCards === 0) return;

    // ==========================================
    // 1. CONFIGURAÇÃO INICIAL (OS 3 ATOS ESPACIAIS)
    // ==========================================
    cards.forEach((card, i) => {
      if (i === 0) {
        // ATO I (Foco Inicial): Nasce no centro perfeito da leitura
        gsap.set(card, { 
          x: 0, y: 0, z: 0, 
          rotateX: 0, rotateY: 0, rotateZ: 0, 
          scale: 1, opacity: 1, filter: "blur(0px)", 
          pointerEvents: "auto" 
        });
      } else if (i % 3 === 1) {
        // ATO II (Acoplamento Orbital): Espera na lateral DIREITA profunda girado no eixo Y
        gsap.set(card, { 
          x: "80%", y: 0, z: -800, 
          rotateX: 0, rotateY: -35, rotateZ: -2, 
          scale: 0.8, opacity: 0, filter: "blur(12px)", 
          pointerEvents: "none" 
        });
      } else {
        // ATO III (Inspeção Top-Down): Espera no ABISMO SUPERIOR girado no eixo X
        gsap.set(card, { 
          x: 0, y: "-60%", z: -1000, 
          rotateX: -25, rotateY: 0, rotateZ: 2, 
          scale: 0.7, opacity: 0, filter: "blur(16px)", 
          pointerEvents: "none" 
        });
      }
    });

    // ==========================================
    // 2. TIMELINE MASTER (SYNCHRONIZED CAMERA RIG)
    // ==========================================
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: `+=${totalCards * 130}%`, // Tempo de scroll estendido para leitura confortável
        pin: true,
        scrub: 1.2, // Scrub um pouco mais suave (1.2s) para dar peso espacial
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // REGRA B: EMISSÃO DE TELEMETRIA PARA O THREE.JS (SEM ACOPLAMENTO BRUTO)
          // Avisamos ao canvas WebGL onde o scroll está para ele girar a rede vetorial junto!
          window.dispatchEvent(new CustomEvent('spatial-camera-update', {
            detail: { progress: self.progress, velocity: self.getVelocity() }
          }));
        }
      }
    });

    // ==========================================
    // 3. COREOGRAFIA DE TRANSIÇÃO ENTRE OS NÓS
    // ==========================================
    for (let i = 0; i < totalCards - 1; i++) {
      const currentCard = cards[i];
      const nextCard = cards[i + 1];

      // A) O Card Atual sai do foco (Voa para trás da câmera ou para a esquerda)
      tl.to(currentCard, {
        x: i % 2 === 0 ? "-40%" : "0%", // Alterna saída lateral ou mergulho
        y: i % 2 === 0 ? 0 : "40%",
        z: 500, // Atravessa a câmera para a frente
        rotateY: i % 2 === 0 ? 25 : 0,
        rotateX: i % 2 === 0 ? 0 : -20,
        scale: 1.2,
        opacity: 0,
        filter: "blur(15px)",
        pointerEvents: "none",
        duration: 1,
        ease: "power2.inOut"
      }, `scene-${i}`);

      // B) O Próximo Card assume a ZONA DE LEITURA ESTÁVEL (Regra A do Tech Lead)
      tl.to(nextCard, {
        x: 0, 
        y: 0, 
        z: 0,
        rotateX: 0, // CRAVADO EM 0° PARA LEITURA CRISTALINA!
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        pointerEvents: "auto",
        duration: 1,
        ease: "power2.inOut"
      }, `scene-${i}`);
    }
  }, { scope: triggerRef });

  return (
    <section 
      id="projects" 
      ref={triggerRef} 
      className="relative w-full h-screen bg-gradient-to-b from-black via-[#0f172a] to-[#0f172a] overflow-hidden flex flex-col justify-between py-12 px-6 md:px-20"
    >
      {/* Luz Ambiental 3D de Fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* 1. Cabeçalho Padronizado da Seção */}
      <div className="relative z-20 max-w-7xl mx-auto w-full shrink-0">
        <SectionHeader 
          step={t.headers?.projects?.step || "01"} 
          subtitle={t.headers?.projects?.subtitle || "SCALE_ARCHITECTURE"} 
          title={t.headers?.projects?.title || "Projetos & Sistemas"} 
          status={t.headers?.projects?.status || "PROD_ACTIVE"}
        />
      </div>

      {/* 2. O Palco Espacial (Com perspectiva focal profunda de 2000px) */}
      <div 
        ref={stageRef} 
        className="relative flex-1 w-full max-w-7xl mx-auto flex items-center justify-center [perspective:2000px] [transform-style:preserve-3d]"
      >
        {PROJECTS.map((project: Project, i: number) => (
          <div 
            key={project.id} 
            className="spatial-card absolute inset-0 m-auto w-full flex items-center justify-center will-change-transform"
          >
            {/* Componente 100% tipado sendo renderizado na coordenada vetorial */}
            <ProjectCard project={project} index={i} lang={lang} />
          </div>
        ))}
      </div>

      {/* 3. Rodapé de Telemetria e HUD Espacial */}
      <div className="relative z-20 max-w-7xl mx-auto w-full shrink-0 flex items-center justify-between font-mono text-xs text-slate-500 border-t border-white/5 pt-4 mt-auto">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-blue-400 animate-ping" />
          SPATIAL RIG // AETHER-1 ARCHITECTURE
        </span>
        <span className="hidden md:inline-block">3-ACT ORBITAL CHOREOGRAPHY // Z-AXIS ENABLED</span>
        <span>TOTAL_NODES: 0{PROJECTS.length}</span>
      </div>
    </section>
  );
};