'use client';

import type { RefObject } from 'react';
import { gsap } from '@/lib/gsap';
import { DURATION, EASE, INTERACTION } from '../tokens';
import { useMotionContext } from './useMotionContext';

/** Magnetic button. Somente desktop com mouse e sem reduced-motion. */
export function useMagnetic<T extends HTMLElement>(
  ref: RefObject<T | null>,
  strength: number = INTERACTION.magneticStrength,
): void {
  useMotionContext(
    ref,
    ({ desktop }) => {
      const el = ref.current;
      if (!el || !desktop) return;

      const xTo = gsap.quickTo(el, 'x', { duration: DURATION.base, ease: EASE.out });
      const yTo = gsap.quickTo(el, 'y', { duration: DURATION.base, ease: EASE.out });

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        xTo((e.clientX - (rect.left + rect.width / 2)) * strength);
        yTo((e.clientY - (rect.top + rect.height / 2)) * strength);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    },
    [strength],
  );
}
