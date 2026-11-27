/** Media queries usadas pelo `gsap.matchMedia()` e pelos hooks. */
export const MEDIA = {
  reduce: '(prefers-reduced-motion: reduce)',
  full: '(prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 1023px)',
  desktop:
    '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  isDesktop: '(min-width: 1024px) and (hover: hover) and (pointer: fine)',
} as const;

export interface MotionConditions {
  /** Usuário não pediu redução de movimento. */
  full: boolean;
  /** Desktop com mouse e sem reduced-motion (magnetic, tilt, cursor). */
  desktop: boolean;
  mobile: boolean;
  reduce: boolean;
}
