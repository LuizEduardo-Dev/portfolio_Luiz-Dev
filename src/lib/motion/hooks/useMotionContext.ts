'use client';

import type { RefObject } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MEDIA, type MotionConditions } from '../media';

type Setup = (conditions: MotionConditions) => void | (() => void);

/**
 * Ponte para `gsap.matchMedia()`: executa `setup` com as condições
 * (desktop / mobile / reduced-motion) e reverte tudo no cleanup ou
 * quando as condições mudam.
 */
export function useMotionContext<T extends Element>(
  scope: RefObject<T | null>,
  setup: Setup,
  dependencies: ReadonlyArray<unknown> = [],
): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia(scope.current ?? undefined);
      mm.add(
        {
          full: MEDIA.full,
          desktop: MEDIA.desktop,
          mobile: MEDIA.mobile,
          reduce: MEDIA.reduce,
        },
        (ctx) => {
          const c = ctx.conditions ?? {};
          return setup({
            full: Boolean(c.full),
            desktop: Boolean(c.desktop),
            mobile: Boolean(c.mobile),
            reduce: Boolean(c.reduce),
          });
        },
      );
      return () => mm.revert();
    },
    { scope, dependencies: [...dependencies], revertOnUpdate: true },
  );
}
