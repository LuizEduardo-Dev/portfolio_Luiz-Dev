'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '@/context/LanguageContext';
import { Github, Linkedin, Mail, Terminal, ArrowUpRight, ShieldCheck, Cpu, Radio } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

interface SocialNodeProps {
  href: string;                  // Uma URL pura
  icon: React.ReactNode;         // O ícone JSX do Lucide (ex: <Github />)
  label: string;                 // O nome (ex: "LinkedIn")
  address: string;               // O subtexto (ex: "/in/luiz-eduardo01")
  status: string;                // Ex: "PORT_OPEN"
  latency?: string;              // Ex: "24ms" (Opcional, com o sinal de ?)
}



export const Contact = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useGSAP(() => {
    // 1. Stagger cinemático de entrada
    gsap.fromTo(".contact-reveal",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );

    // 2. Animação contínua do radar de conexão
    gsap.to(".radar-pulse", {
      scale: 1.8,
      opacity: 0,
      repeat: -1,
      duration: 2,
      ease: "power1.out"
    });
  }, { scope: containerRef });

  return (
    <section 
      id="contact" 
      ref={containerRef} 
      className="relative min-h-screen w-full bg-transparent py-32 px-6 md:px-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Luz ambiental de fundo (Glow Azul/Laranja) */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto">
        
        {/* Cabeçalho Limpo */}
        <div className="contact-reveal">
          <SectionHeader
            step={t.headers?.contact?.step || "03"}
            subtitle={t.headers?.contact?.subtitle || "SYSTEM_CONNECT"}
            title={t.headers?.contact?.title || "Vamos Construir Algo?"}
            status={t.headers?.contact?.status || "LISTENING"}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8">

          {/* Lado Esquerdo: Console de Conexão Direta (5 Colunas) */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* Painel de Status de Rede */}
              <div className="contact-reveal flex items-center gap-3 p-3 bg-slate-900/80 border border-white/10 rounded-xl mb-6 font-mono text-xs text-slate-300">
                <div className="relative flex items-center justify-center size-4">
                  <span className="radar-pulse absolute size-full rounded-full bg-emerald-500/50"></span>
                  <span className="size-2 rounded-full bg-emerald-500"></span>
                </div>
                <span>PORT_3000 // OPEN_FOR_CONTRACTS</span>
              </div>

              <p className="contact-reveal text-slate-300 font-inter text-base md:text-lg leading-relaxed mb-8">
                {t.contactDesc}
              </p>
            </div>

            {/* O Botão de Execução do WhatsApp */}
            <div className="contact-reveal pt-4">
              <a
                href="/api/whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full flex items-center justify-between p-5 bg-slate-900 hover:bg-slate-800 text-white font-mono rounded-2xl border border-orange-500/40 hover:border-orange-500 transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.15)] overflow-hidden"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-slate-950 transition-all">
                    <Terminal size={22} />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] text-slate-400 font-mono">EXC // DIRECT_LINK</span>
                    <span className="font-anton uppercase text-xl tracking-wider text-white group-hover:text-orange-400 transition-colors">
                      {t.btnWhatsapp}
                    </span>
                  </div>
                </div>
                
                <ArrowUpRight size={22} className="text-orange-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <span className="inline-block mt-2 font-mono text-[10px] text-slate-500">
                * Encrypted routing to prevent scraping.
              </span>
            </div>
          </div>

          {/* Lado Direito: Nodes de Rede / Socials (7 Colunas) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            
            <div className="contact-reveal flex items-center justify-between pb-2 border-b border-white/5 font-mono text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><Radio size={14}/> AVAILABLE_NODES</span>
              <span>PROTOCOL // HTTPS_SSH</span>
            </div>

            <SocialNode
              href="mailto:luizeduardo252017@gmail.com"
              icon={<Mail size={24} />}
              label={t.btnEmail || "E-mail"}
              address="luizeduardo252017@gmail.com"
              status="SSL_SECURED"
              latency="12ms"
            />
            <SocialNode
              href="https://linkedin.com/in/luiz-eduardo01"
              icon={<Linkedin size={24} />}
              label="LinkedIn"
              address="/in/luiz-eduardo01"
              status="PORT_OPEN"
              latency="24ms"
            />
            <SocialNode
              href="https://github.com/LuizEduardo-Dev"
              icon={<Github size={24} />}
              label="GitHub"
              address="/LuizEduardo-Dev"
              status="REPO_ACTIVE"
              latency="8ms"
            />

            {/* Banner de Segurança Industrial */}
            <div className="contact-reveal mt-4 p-4 bg-slate-900/40 border border-white/5 rounded-xl flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-blue-400" /> SYSTEM INTEGRITY VERIFIED
              </span>
              <span className="text-slate-500">2026 // EDSystems</span>
            </div>

          </div>

        </div>
      </div>

      {/* Footer Industrial */}
      <div className="relative z-10 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Cpu size={14} className="text-orange-500" />
          <span>LUIZ EDUARDO // FULL STACK ENGINEER</span>
        </div>
        <span>BUILT WITH NEXT.JS 15, TS & GSAP</span>
        <span>STATUS: ALL SYSTEMS NOMINAL</span>
      </div>
    </section>
  );
};

// Sub-componente evoluído: "SocialNode" com telemetria
const SocialNode: React.FC<SocialNodeProps> = ({ href, icon, label, address, status, latency }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="contact-reveal group relative flex items-center justify-between p-5 bg-slate-900/50 hover:bg-slate-900 border border-white/5 hover:border-slate-700/80 rounded-2xl transition-all duration-300 overflow-hidden"
  >
    <div className="flex items-center gap-5">
      <div className="p-3 bg-white/5 text-slate-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 rounded-xl transition-all">
        {icon}
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <span className="text-white font-anton uppercase text-xl tracking-wide group-hover:text-blue-400 transition-colors">
            {label}
          </span>
          <span className="px-1.5 py-0.5 bg-slate-800 text-[9px] font-mono text-slate-400 rounded border border-white/5">
            {status}
          </span>
        </div>
        <span className="text-slate-400 font-mono text-xs mt-0.5">{address}</span>
      </div>
    </div>

    <div className="flex items-center gap-4 font-mono text-xs">
      <span className="hidden sm:inline-block text-slate-600 group-hover:text-slate-400 transition-colors">
        PING: {latency}
      </span>
      <div className="p-2 text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all">
        <ArrowUpRight size={20} />
      </div>
    </div>
  </a>
);