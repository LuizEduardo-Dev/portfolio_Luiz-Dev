'use client';

import type { RefObject } from 'react';
import { gsap, SplitText, ScrollTrigger } from '@/lib/gsap';
import { DISTANCE, DURATION, EASE, STAGGER } from '../tokens';
import { useMotionContext } from './useMotionContext';

export interface SplitRevealOptions {
  type?: 'lines' | 'words';
  /** Anima ao entrar na viewport (padrão) ou imediatamente. */
  onScroll?: boolean;
  /** Quando qualquer valor muda (ex.: texto/idioma), desfaz e refaz o split. */
  dependencies?: ReadonlyArray<unknown>;
}

/**
 * Split por linha/palavra com reveal. `SplitText` com `autoSplit` aguarda
 * `document.fonts.ready` e refaz no resize. `aria: 'auto'` mantém o
 * aria-label no pai e aria-hidden nos spans gerados.
 *
 * Usa `fromTo` explícito para garantir que o estado final (`yPercent: 0, autoAlpha: 1`)
 * seja sempre atingido mesmo se `autoSplit` disparar após navegação de rota.
 */
export function useSplitReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { type = 'lines', onScroll = true, dependencies = [] }: SplitRevealOptions = {},
): void {
  useMotionContext(
    ref,
    ({ full }) => {
      const el = ref.current;
      if (!el || !full) return; // reduced-motion: estado final estático

      const split = SplitText.create(el, {
        type,
        autoSplit: true,
        aria: 'auto',
        mask: type === 'lines' ? 'lines' : undefined,
        onSplit(self) {
          const targets = type === 'lines' ? self.lines : self.words;
          return gsap.fromTo(
            targets,
            {
              yPercent: type === 'lines' ? 100 : 0,
              y: type === 'lines' ? 0 : DISTANCE.sm,
              autoAlpha: type === 'lines' ? 1 : 0,
            },
            {
              yPercent: 0,
              y: 0,
              autoAlpha: 1,
              duration: DURATION.slow,
              ease: EASE.out,
              stagger: STAGGER.base,
              scrollTrigger: onScroll
                ? { trigger: el, start: 'top 85%', once: true }
                : undefined,
            },
          );
        },
      });

      return () => {
        split.revert();
        ScrollTrigger.refresh();
      };
    },
    dependencies,
  );
}
