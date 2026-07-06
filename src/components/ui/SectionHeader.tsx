// components/ui/SectionHeader.tsx
import React from 'react';

interface SectionHeaderProps {
  step: string;
  subtitle: string;
  title: string;
  status?: string;
}

export const SectionHeader = ({ step, subtitle, title, status = "ONLINE" }: SectionHeaderProps) => {
  return (
    <div className="mb-16">
      {/* Linha de Status / Telemetria */}
      <div className="flex items-center gap-3 mb-3 font-mono text-xs md:text-sm tracking-[0.3em] uppercase">
        
        {/* O LED Tech (Branco/Prata Industrial) */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-200 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"></span>
        </span>

        <span className="text-orange-500 font-bold">{step}.</span>
        <span className="text-slate-300">{subtitle}</span>
        
        {/* Badge de Status */}
        <span className="hidden md:inline-block ml-auto px-2 py-0.5 text-[9px] bg-slate-900 text-slate-300 border border-slate-700/60 rounded">
          STATUS: {status}
        </span>
      </div>

      {/* Título Principal */}
      <h3 className="text-white font-anton text-4xl md:text-6xl uppercase tracking-tight">
        {title} <span className="animate-pulse font-mono text-orange-500 text-3xl md:text-5xl">_</span>
      </h3>
    </div>
  );
};