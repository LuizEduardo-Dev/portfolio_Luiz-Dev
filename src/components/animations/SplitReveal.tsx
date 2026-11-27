'use client';

import { createElement, useRef, type ElementType } from 'react';
import { useSplitReveal, type SplitRevealOptions } from '@/lib/motion/hooks/useSplitReveal';

interface SplitRevealProps extends Omit<SplitRevealOptions, 'dependencies'> {
  /** Texto já traduzido (ex.: `t.heroSubtitle`). */
  text: string;
  as?: ElementType;
  className?: string;
}

/**
 * Título com split reveal compatível com i18n: `key={text}` remonta o
 * elemento ao trocar o idioma, evitando conflito entre o DOM do React e
 * os spans do SplitText (sem spans duplicados). O hook refaz o split.
 */
export function SplitReveal({ text, as = 'h2', className, type, onScroll }: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  useSplitReveal(ref, { type, onScroll, dependencies: [text] });

  return createElement(as, { ref, key: text, className }, text);
}
