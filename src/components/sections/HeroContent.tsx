'use client';
import React, { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { SplitReveal } from '@/components/animations/SplitReveal';
import { useLanguage } from '@/context/LanguageContext';
import { useMagnetic } from '@/lib/motion/hooks/useMagnetic';
import { DURATION } from '@/lib/motion/tokens';

interface HeroContentProps {
  forwardRef: React.Ref<HTMLDivElement>;
  /** Reduced-motion: layout normal em fluxo, sem sobreposição de camadas. */
  staticLayout?: boolean;
}

export const HeroContent: React.FC<HeroContentProps> = ({ forwardRef, staticLayout = false }) => {
  const { t } = useLanguage();
  const lenis = useLenis();
  const ctaRef = useRef<HTMLButtonElement>(null);
  useMagnetic(ctaRef);

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    // O Lenis navega suavemente até a seção, respeitando os pinos do GSAP.
    lenis?.scrollTo('#projects', {
      offset: 0,
      duration: DURATION.hero,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
    });
  };

  const layout = staticLayout
    ? 'relative min-h-screen'
    : 'absolute inset-0 will-change-transform';

  return (
    <div ref={forwardRef} className={`hero-layer ${layout} flex flex-col justify-between pt-20 pb-12`}>
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 lg:block lg:px-12 w-full mt-10 md:mt-24">
        <h1 className="text-4xl md:text-7xl font-medium tracking-tight text-text">
          <SplitReveal as="span" text={t.heroTitle} onScroll={false} className="block" />
          <SplitReveal
            as="span"
            text={t.heroTitleAccent}
            onScroll={false}
            className="block text-blue-300"
          />
        </h1>
        <SplitReveal
          as="p"
          text={t.heroDesc}
          onScroll={false}
          className="mt-8 max-w-xl text-lg text-text-muted font-mono"
        />
        <button
          ref={ctaRef}
          onClick={handleScrollToProjects}
          className="mt-12 inline-flex items-center h-12 rounded-full pl-6 pr-4 bg-blue-500 hover:bg-blue-300 hover:text-bg text-text font-medium transition-colors cursor-pointer"
        >
          <span>{t.heroCta}</span>
          <ChevronRight className="ml-1 size-5" />
        </button>
      </div>
    </div>
  );
};
