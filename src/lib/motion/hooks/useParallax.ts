'use client';

import type { RefObject } from 'react';
import { gsap } from '@/lib/gsap';
import { EASE, INTERACTION } from '../tokens';
import { useMotionContext } from './useMotionContext';

/** Parallax suave via `yPercent` (transform) com scrub. Desligado em reduced-motion. */
export function useParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  speed: number = INTERACTION.parallaxSpeed,
): void {
  useMotionContext(
    ref,
    ({ full }) => {
      const el = ref.current;
      if (!el || !full) return;
      gsap.fromTo(
        el,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: EASE.linear,
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    },
    [speed],
  );
}
