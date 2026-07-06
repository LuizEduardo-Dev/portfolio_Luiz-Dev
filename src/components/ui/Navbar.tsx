'use client';

import { useState, useRef, useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { Menu, X, Globe, User, Briefcase, Mail, Code2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useLenis } from 'lenis/react';
import { translations } from '@/context/LanguageContext';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const dockRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const lenis = useLenis();

  const pendingScroll = useRef<string | null>(null);

  useEffect(() => {
    setIsMounted(true)
  }, [])

 useGSAP(() => {
    if (!isMounted) return;

    // 1. Configuramos o estado atual cravado (Adicionado pointerEvents dinâmico aqui)
    gsap.set(dockRef.current, { 
      xPercent: -50, 
      left: "50%", 
      y: isOpen ? 24 : -100, 
      autoAlpha: isOpen ? 1 : 0,
      pointerEvents: isOpen ? "auto" : "none", // <-- VAI SOBRESCREVER O TAILWIND NO F5!
      scale: isOpen ? 1 : 0.9 
    });

    if (isOpen) {
      gsap.to(dockRef.current, {
        y: 24,
        autoAlpha: 1,
        pointerEvents: "auto", // <-- REVELA E ATIVA OS CLIQUES DO MOUSE!
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.2)"
      });
    } else {
      gsap.to(dockRef.current, {
        y: -100,
        autoAlpha: 0,
        pointerEvents: "none", // <-- ESCONDE E DESATIVA OS CLIQUES IMEDIATAMENTE!
        scale: 0.9,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          if (pendingScroll.current && lenis) {
            lenis.scrollTo(`#${pendingScroll.current}`, {
              offset: 0,
              duration: 1.5,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
            pendingScroll.current = null;
          }
        }
      });
    }
  }, [isOpen, isMounted, lenis]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    pendingScroll.current = targetId;
    setIsOpen(false);
  };

  const getIcon = (key: string) => {
    switch (key.toLowerCase()) {
      case 'about':
      case 'sobre': return <User size={20} />;
      case 'projects':
      case 'projetos': return <Briefcase size={20} />;
      case 'skills':
      case 'habilidades': return <Code2 size={20} />;
      case 'contact':
      case 'contato': return <Mail size={20} />;
      default: return <Globe size={20} />;
    }
  };

  return (
    <>
      <button
        id='nav-toggle'
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 right-6 z-[999] p-3 bg-zinc-900/40 hover:bg-zinc-800/60 backdrop-blur-xl border border-white/10 rounded-full text-white shadow-2xl transition-colors"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* O Dock flutuando no topo */}
    {/* O Dock: Note as classes de hover restauradas e tunadas com física elástica */}
      <div 
        ref={dockRef}
        className="fixed top-0 z-[998] opacity-0 pointer-events-none -translate-y-full flex items-center justify-center gap-1 p-2 rounded-2xl bg-slate-950/80 border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
      >
        {(Object.keys(translations.pt.nav) as Array<keyof typeof translations.pt.nav>).map((key) => (
          <a
            key={key}
            href={`#${key}`}
            onClick={(e) => handleNavClick(e, key)}
            // AQUI ESTÁ A MAGIA: scale-125, mx-2.5, -translate-y-1.5 e a curva elástica cubic-bezier!
            className="group relative flex items-center justify-center w-12 h-12 rounded-xl bg-transparent hover:bg-white/10 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-125 hover:-translate-y-1.5 hover:mx-2.5 cursor-pointer will-change-transform"
          >
            <span className="absolute -bottom-10 opacity-0 group-hover:opacity-100 group-hover:translate-y-1 transition-all duration-300 text-white/90 font-mono text-[10px] whitespace-nowrap bg-slate-900 px-2 py-1 rounded-md border border-white/10 pointer-events-none shadow-lg z-20">
              {lang === 'pt' ? translations.pt.nav[key] : translations.en.nav[key]}
            </span>
            <span className="text-slate-400 group-hover:text-white transition-colors duration-200">
              {getIcon(key)}
            </span>
          </a>
        ))}

        <div className="w-[1px] h-6 bg-white/10 mx-1 rounded-full shrink-0" />

        {/* O botão de idioma com a mesma física elástica */}
        <button
          onClick={toggleLang}
          aria-label="Toggle Language"
          className="group relative flex items-center justify-center w-12 h-12 rounded-xl bg-transparent hover:bg-white/10 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-125 hover:-translate-y-1.5 hover:mx-2.5 cursor-pointer will-change-transform"
        >
          <span className="absolute -bottom-10 opacity-0 group-hover:opacity-100 group-hover:translate-y-1 transition-all duration-300 text-white/90 font-mono text-[10px] whitespace-nowrap bg-slate-900 px-2 py-1 rounded-md border border-white/10 pointer-events-none shadow-lg z-20">
            {lang === 'pt' ? 'EN' : 'PT-BR'}
          </span>
          <Globe size={20} className="text-orange-500 group-hover:text-orange-400 transition-colors duration-200" />
        </button>
      </div>
    </>
  );
};