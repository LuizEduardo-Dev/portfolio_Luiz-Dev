import type { ReactNode } from 'react';
import { HeroAtmosphere } from '@/components/animations/HeroAtmosphere';
import { HeroContent } from './HeroContent';

interface HeroProps {
  /** Seções subsequentes que compartilham o mesmo palco da névoa fixa (ex.: ProfileReveal). */
  children?: ReactNode;
}

export function Hero({ children }: HeroProps) {
  return (
    <div className="relative w-full bg-bg">
      {/* Palco sticky: mantém a névoa fluida fixa durante a Hero e os filhos (ProfileReveal). */}
      <div className="pointer-events-none sticky top-0 z-0 h-screen w-full overflow-hidden">
        <HeroAtmosphere />
      </div>

      {/* Conteúdo sobreposto à névoa fixa */}
      <div className="relative z-10 -mt-[100vh]">
        <section className="relative h-screen w-full">
          <HeroContent />
        </section>
        {children}
      </div>

      {/* Fusão suave na base do palco para eliminar corte seco ao entrar em Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-linear-to-t from-bg via-bg/75 to-transparent"
      />
    </div>
  );
}
