/**
 * Tokens de motion da V3. Nenhum componente deve usar valores literais
 * de duração, easing ou distância: sempre importar daqui.
 */

export const DURATION = {
  instant: 0.14,
  fast: 0.3,
  base: 0.6,
  slow: 1,
  hero: 1.4,
} as const;

/** Curvas bézier; registradas como CustomEase em `@/lib/gsap`. */
export const EASE_CURVES = {
  out: '0.16, 1, 0.3, 1',
  inOut: '0.76, 0, 0.24, 1',
  expo: '0.19, 1, 0.22, 1',
} as const;

export type EaseName = keyof typeof EASE_CURVES;

/** Nomes das eases customizadas no GSAP. */
export const EASE = {
  out: 'motion-out',
  inOut: 'motion-in-out',
  expo: 'motion-expo',
  linear: 'none',
} as const;

export const DISTANCE = {
  sm: 16,
  md: 32,
  lg: 64,
} as const;

export const STAGGER = {
  tight: 0.04,
  base: 0.08,
  loose: 0.15,
} as const;

/** Limites de interação. Tilt: 2°–4° (regra do AGENTS.md). */
export const INTERACTION = {
  tiltMax: 3,
  magneticStrength: 0.3,
  magneticInnerRatio: 0.45,
  parallaxSpeed: 12,
} as const;

/** Parâmetros de ScrollTrigger compartilhados. */
export const SCROLL = {
  profilePin: '+=110%',
  projectsPerAct: 115,
  scrub: 0.6,
  projectsScrub: 0.85,
  masterScrub: 1,
} as const;

/** Parâmetros da transição 3D "Camera Pitch" (eixo X + Z) entre seções no desktop. */
export const CAMERA_PITCH = {
  perspective: 1400,
  enterRotateX: -18,
  exitRotateX: 22,
  backdropTiltX: 48,
  depthZ: -160,
} as const;
