import React from 'react';
import Image from 'next/image';
import { Lock, Info, Code } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCardProps } from '@/types/project';

export const ProjectCard = ({ project, index, lang }: ProjectCardProps) => {
  return (
    <div className="project-card group relative shrink-0 w-[92vw] md:w-[78vw] lg:w-[68vw] h-[70vh] mx-6 rounded-3xl bg-slate-900/30 border border-white/5 backdrop-blur-xl overflow-hidden flex flex-col will-change-transform">
      
      {/* 1. Window Header (IDE style) */}
      <div className="w-full h-10 bg-slate-900/80 border-b border-white/5 flex items-center px-4 gap-2 font-mono text-[11px] text-slate-400">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/80"></span>
        </span>
        <span className="ml-4 flex items-center gap-2">
            <Info size={12} className="text-slate-500"/>
            PROJ ID: {project.id || `P00${index + 1}`}
        </span>
        <span className="hidden md:inline-block ml-6 px-2 py-0.5 text-[10px] bg-white text-slate-950 border border-slate-700/60 rounded">
          STATUS: PROD_ACTIVE
        </span>
        <span className="hidden md:inline-block ml-4 text-[10px] text-slate-500">UPTIME: 99.98%</span>
        <span className="hidden md:inline-block ml-auto opacity-70">
            $ inspect_code --project_details
        </span>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 p-6 md:p-8">
        {/* 2. Visualizer Window (Monitor) */}
        <div className="relative w-full md:w-[50%] h-64 md:h-full rounded-2xl overflow-hidden border border-slate-700/60 bg-black flex items-center justify-center">
          <div className="relative w-[90%] h-[90%] rounded-xl overflow-hidden shadow-2xl border border-slate-800/80">
            <Image 
              src={project.image || "/mockup_monitor.jpg"} 
              alt={project.title} 
              fill 
              sizes=''
              priority
              className="object-cover" 
            />
            {/* Overlay Glass Telemetria */}
            <div className="absolute inset-0 bg-blue-950/30 mix-blend-multiply" />
            <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1 bg-slate-900/60 border border-white/10 rounded-full font-mono text-[10px] text-blue-200 backdrop-blur-sm">
                <span className="animate-pulse relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-400"></span>
                LIVE_TELEMETRY // SYS_OK
            </div>
            {/* Dados Falsos de Performance */}
            <div className="absolute bottom-3 left-3 right-3 p-3 bg-slate-950/70 border border-white/5 rounded-lg font-mono text-[10px] text-slate-400 backdrop-blur-sm grid grid-cols-2 gap-x-3 gap-y-1">
                <span>CPU Load: 14%</span>
                <span>Active Users: 4.5k</span>
                <span>Memory: 2.1GB / 8GB</span>
                <span>Database: PostgreSQL</span>
                <span className="col-span-2 text-white opacity-90 mt-1">Status: Stable</span>
            </div>
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/20 rounded-full"></div> {/* Stand */}
        </div>

        {/* 3. Engineering Details (Bento Grid style) */}
        <div className="flex-1 flex flex-col justify-between py-2">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Bloco Título/Desafio */}
            <div className="col-span-2">
                <SectionHeader step={`01.${index + 1}`} subtitle="SYSTEM_BLUEPRINT" title={project.title} status={project.comingSoon ? "DEV" : "PROD"}/>
                <p className="text-slate-400 -mt-8 font-inter text-base md:text-lg leading-relaxed max-w-2xl">
                    {lang === 'pt' ? project.descPt : project.descEn}
                </p>
            </div>

           {/* Bloco Infraestrutura */}
            <div className="md:col-span-2 relative p-6 bg-slate-900/60 border border-white/5 rounded-2xl flex flex-col justify-between overflow-hidden group/infra">
              
              {/* 1. Marca d'água de Fundo (Posição Absoluta = Zero conflito no Flexbox!) */}
              <svg className="absolute -right-6 -bottom-6 size-40 text-white/[0.03] group-hover/infra:text-blue-500/10 group-hover/infra:scale-110 transition-all duration-700 pointer-events-none -rotate-12" viewBox="0 0 100 100" fill="currentColor">
                <circle cx="20" cy="50" r="4"/>
                <circle cx="50" cy="20" r="4"/>
                <circle cx="50" cy="80" r="4"/>
                <circle cx="80" cy="50" r="4"/>
                <line x1="20" y1="50" x2="50" y2="20" stroke="currentColor" strokeWidth="0.8"/>
                <line x1="20" y1="50" x2="50" y2="80" stroke="currentColor" strokeWidth="0.8"/>
                <line x1="50" y1="20" x2="80" y2="50" stroke="currentColor" strokeWidth="0.8"/>
                <line x1="50" y1="80" x2="80" y2="50" stroke="currentColor" strokeWidth="0.8"/>
              </svg>

              {/* 2. Cabeçalho do Bloco */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                <h4 className="text-slate-400 font-mono text-xs uppercase tracking-widest flex items-center gap-2 font-bold">
                  <Code size={16} className="text-blue-400" /> 
                  <span>INFRASTRUCTURE_STACK</span>
                </h4>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider hidden sm:inline-block">
                  [CLUSTERS_ACTIVE]
                </span>
              </div>

              {/* 3. Container das Pílulas (Isolado, compacto e centralizado no eixo Y) */}
              <div className="relative z-10 flex flex-wrap items-center gap-2.5 my-auto py-2">
                {project.tech.map((t: string) => (
                  <span 
                    key={t} 
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 h-fit bg-slate-950/90 border border-white/10 rounded-lg text-[11px] font-mono text-blue-200 uppercase tracking-wide hover:border-blue-500/50 hover:bg-blue-950/40 hover:text-white hover:scale-[1.03] transition-all duration-300 cursor-default shadow-sm"
                  >
                    {/* LED de serviço online */}
                    <span className="size-1.5 rounded-full bg-blue-500/70 group-hover/infra:bg-blue-400 animate-pulse" />
                    <span className="leading-none mt-[1px]">{t}</span>
                  </span>
                ))}
              </div>

              {/* 4. Rodapé de Telemetria do Bloco */}
              <div className="relative z-10 mt-4 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-slate-500">
                <span>TOTAL_NODES: 0{project.tech.length}</span>
                <span className="text-emerald-400/80 flex items-center gap-1 font-semibold">
                  <span className="size-1.5 rounded-full bg-emerald-500 inline-block" />
                  STABLE_ENVIRONMENT
                </span>
              </div>

            </div>
          </div>

          {/* Console de Ação */}
          <div className="mt-8 flex items-center">
            {project.comingSoon ? (
              <div className="w-full flex items-center justify-center gap-3 p-4 bg-slate-900 rounded-xl text-slate-500 font-mono text-sm border border-white/5">
                <Lock size={16} /> {lang === 'pt' ? 'Sistema em Desenvolvimento' : 'System in Development'}
              </div>
            ) : (
              <a 
                href={project.link} 
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl font-mono text-sm text-white bg-slate-900 border border-orange-500/30 hover:border-orange-400 hover:scale-[1.02] transition-all hover:bg-slate-800 hover:text-orange-400 group/btn"
              >
                <span className="text-orange-500 font-bold group-hover/btn:text-orange-400">AÇÃO // INSPECT_CODE</span> 
                <span className="hidden md:inline-block text-slate-500 group-hover/btn:text-slate-300">$ git clone repository_url</span>
                <span className="text-orange-500 group-hover/btn:text-orange-400">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};