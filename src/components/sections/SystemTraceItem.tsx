// components/sections/SystemTraceItem.tsx
import React from 'react';
import { Terminal, CheckCircle2, ArrowRight } from 'lucide-react';

export interface TraceItemData {
  year: string;
  title: string;
  desc: string;
}

interface SystemTraceItemProps {
  item: TraceItemData;
  index: number;
}

export const SystemTraceItem: React.FC<SystemTraceItemProps> = ({ item, index }) => {
  // Simula um código de hash de commit baseado no índice (Ex: #E4D9_01)
  const commitHash = `SYS_LOG // 0x202${6 - index}`;
  const isLatest = index === 0; // Marca o ano de 2026 como o processo atual

  return (
    <div className="system-trace-item group relative pl-0 md:pl-6 transition-all duration-300 will-change-transform">
      
      {/* Conector de Linha Lógica (Apenas Desktop) */}
      <div className="hidden md:block absolute left-0 top-8 w-6 h-[1px] bg-slate-800 group-hover:bg-orange-500/50 transition-colors" />

      {/* Card do Log */}
      <div className={`p-6 md:p-8 rounded-2xl border transition-all duration-500 ${
        isLatest 
          ? 'bg-slate-900/80 border-orange-500/40 shadow-[0_0_30px_rgba(249,115,22,0.1)]' 
          : 'bg-slate-900/30 border-white/5 hover:border-slate-700/80 hover:bg-slate-900/50'
      }`}>
        
        {/* Cabeçalho do Log (Meta Dados) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4 mb-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <Terminal size={14} className={isLatest ? "text-orange-500 animate-pulse" : "text-slate-500"} />
            <span>{commitHash}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${
              isLatest 
                ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30' 
                : 'bg-slate-800/80 text-slate-400 border border-white/5'
            }`}>
              {item.year}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-slate-500">
              <CheckCircle2 size={12} className="text-emerald-500" /> EXECUTED
            </span>
          </div>
        </div>

        {/* Corpo do Registro */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
          <h4 className="text-white font-anton text-2xl md:text-3xl uppercase tracking-wide group-hover:text-orange-400 transition-colors flex items-center gap-2">
            <span className="text-orange-500 font-mono text-lg opacity-0 group-hover:opacity-100 transition-opacity">&gt;</span>
            {item.title}
          </h4>
        </div>

        {/* Descrição em Estilo de Output de Console */}
        <div className="mt-4 pt-2 font-inter text-slate-300 text-sm md:text-base leading-relaxed border-l-2 border-orange-500/20 pl-4 group-hover:border-orange-500 transition-colors">
          <p>{item.desc}</p>
        </div>

        {/* Rodapé do Card (Micro-interação) */}
        <div className="mt-6 flex items-center justify-end font-mono text-[10px] text-slate-500 group-hover:text-slate-300 transition-colors">
          <span>[INSPECT_MEMORY_BLOCK]</span>
          <ArrowRight size={12} className="ml-1 -translate-x-1 group-hover:translate-x-0 transition-transform text-orange-500" />
        </div>

      </div>
    </div>
  );
};