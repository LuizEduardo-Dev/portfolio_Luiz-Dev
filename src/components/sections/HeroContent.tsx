'use client';
import React, { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { SplitReveal } from '@/components/animations/SplitReveal';
import { useLanguage } from '@/context/LanguageContext';
import { useMagnetic } from '@/lib/motion/hooks/useMagnetic';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { scrollToPosition } from '@/lib/utils/scrollNavigation';

export const HeroContent: React.FC = () => {
  const { t } = useLanguage();
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const ctaRef = useRef<HTMLButtonElement>(null);
  useMagnetic(ctaRef);

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToPosition(lenis, '#projects', reduced);
  };

  return (
    <div className="relative z-10 flex h-full flex-col justify-between pt-20 pb-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-6 lg:block lg:px-12 mt-10 md:mt-24">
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
          data-cursor="magnetic"
          onClick={handleScrollToProjects}
          className="mt-12 inline-flex items-center h-12 rounded-full pl-6 pr-4 bg-blue-500 hover:bg-blue-300 hover:text-bg text-text font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
        >
          <span>{t.heroCta}</span>
          <ChevronRight className="ml-1 size-5" />
        </button>
      </div>
    </div>
  );
};
