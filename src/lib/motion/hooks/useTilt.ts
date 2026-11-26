'use client';

import type { RefObject } from 'react';
import { gsap } from '@/lib/gsap';
import { DURATION, EASE, INTERACTION } from '../tokens';
import { useMotionContext } from './useMotionContext';

const TILT_LIMIT = 4;

/** Micro-tilt (máx. 4°). Somente desktop com mouse e sem reduced-motion. */
export function useTilt<T extends HTMLElement>(
  ref: RefObject<T | null>,
  max: number = INTERACTION.tiltMax,
): void {
  const limit = Math.min(max, TILT_LIMIT);

  useMotionContext(
    ref,
    ({ desktop }) => {
      const el = ref.current;
      if (!el || !desktop) return;

      gsap.set(el, { transformPerspective: 800 });
      const rxTo = gsap.quickTo(el, 'rotationX', { duration: DURATION.base, ease: EASE.out });
      const ryTo = gsap.quickTo(el, 'rotationY', { duration: DURATION.base, ease: EASE.out });

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        ryTo(px * 2 * limit);
        rxTo(-py * 2 * limit);
      };
      const onLeave = () => {
        rxTo(0);
        ryTo(0);
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    },
    [limit],
  );
}
