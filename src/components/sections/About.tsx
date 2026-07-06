'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SystemTraceItem } from './SystemTraceItem';
import { Cpu, ShieldCheck, Database, Layers } from 'lucide-react';
import { TraceItemData } from '@/types/project';

export const About = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useGSAP(() => {
    // Animação de entrada dos cards de Log em Stagger
    gsap.fromTo(".system-trace-item",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 65%",
        }
      }
    );

    // Animação do painel de telemetria (Fade e scale suave)
    gsap.fromTo(".telemetry-panel",
      { opacity: 0, scale: 0.98 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="about" ref={containerRef} className="relative w-full bg-[#0f172a] py-32 px-6 md:px-20 overflow-hidden">
      
      <div className="max-w-6xl mx-auto">
        
        {/* 1. Cabeçalho Padronizado */}
        <SectionHeader 
          step={t.headers?.about?.step || "02"} 
          subtitle={t.headers?.about?.subtitle || "SYSTEM_ORIGIN"} 
          title={t.headers?.about?.title || "Arquitetura & Evolução"} 
          status={t.headers?.about?.status || "STABLE"}
        />

        {/* 2. Painel de Diagnóstico Core (A inovação que distancia da V1) */}
        <div className="telemetry-panel mb-20 p-6 md:p-8 bg-slate-900/60 border border-white/10 rounded-3xl backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono">
            
            <div className="flex flex-col border-r border-white/5 pr-4">
              <span className="text-slate-500 text-[10px] tracking-widest uppercase flex items-center gap-1.5 mb-1">
                <Cpu size={14} className="text-orange-500"/> SYSTEM_UPTIME
              </span>
              <span className="text-white text-2xl md:text-3xl font-bold">4+ ANOS</span>
              <span className="text-slate-400 text-xs mt-1">Since 2022 // EDSystems</span>
            </div>

            <div className="flex flex-col md:border-r border-white/5 pr-4">
              <span className="text-slate-500 text-[10px] tracking-widest uppercase flex items-center gap-1.5 mb-1">
                <Database size={14} className="text-blue-400"/> CORE_BACKEND
              </span>
              <span className="text-white text-2xl md:text-3xl font-bold">JAVA / SPRING</span>
              <span className="text-slate-400 text-xs mt-1">Multitenant & API REST</span>
            </div>

            <div className="flex flex-col border-r md:border-r-0 border-white/5 pr-4 mt-4 md:mt-0">
              <span className="text-slate-500 text-[10px] tracking-widest uppercase flex items-center gap-1.5 mb-1">
                <Layers size={14} className="text-emerald-400"/> FRONTEND_WEB
              </span>
              <span className="text-white text-2xl md:text-3xl font-bold">TS & REACT</span>
              <span className="text-slate-400 text-xs mt-1">Next.js 15 & Angular</span>
            </div>

            <div className="flex flex-col mt-4 md:mt-0">
              <span className="text-slate-500 text-[10px] tracking-widest uppercase flex items-center gap-1.5 mb-1">
                <ShieldCheck size={14} className="text-purple-400"/> DEGREE_STATUS
              </span>
              <span className="text-white text-2xl md:text-3xl font-bold">B.S. COMP SCI</span>
              <span className="text-slate-400 text-xs mt-1">FACENS // 2026</span>
            </div>

          </div>

          {/* Bio em Estilo de Resumo do Sistema */}
          <div className="mt-8 pt-6 border-t border-white/5 font-inter text-slate-300 text-base md:text-lg leading-relaxed max-w-4xl">
            <p>{t.aboutBio}</p>
          </div>
        </div>

        {/* 3. A Esteira de Logs (Antiga Timeline) */}
        <div className="relative pl-0 md:pl-4 border-l-0 md:border-l border-slate-800/80 space-y-8">
          {t.timeline.map((item: TraceItemData, index: number) => (
            <SystemTraceItem key={index} item={item} index={index} />
          ))} 
        </div>

      </div>
    </section>
  );
};