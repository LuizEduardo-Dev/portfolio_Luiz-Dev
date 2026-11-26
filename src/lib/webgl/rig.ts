export type ActName = 'hero' | 'profile' | 'projects' | 'about' | 'contact';

/**
 * Estado interpolado diretamente pela Master Timeline do GSAP (ScrollTrigger)
 * e consumido a cada frame pelo loop WebGL do Stage 3D persistente.
 */
export interface SceneRigState {
  camX: number;
  camY: number;
  camZ: number;
  fov: number;
  lookX: number;
  lookY: number;
  lookZ: number;

  corePosX: number;
  corePosY: number;
  corePosZ: number;
  coreRotX: number;
  coreRotY: number;
  coreRotZ: number;
  coreScale: number;

  ringsScale: number;
  ringsRotX: number;
  ringsRotY: number;
  ringsRotZ: number;
  ringsOpacity: number;
  wireOpacity: number;

  uScrollProgress: number;
  uNoiseStrength: number;
  uDistortion: number;
  uFresnelIntensity: number;
}

/** Estado inicial do Ato 1 (hero) conforme storyboard técnico. */
export function createInitialRigState(): SceneRigState {
  return {
    camX: 0.0,
    camY: 0.2,
    camZ: 6.2,
    fov: 42,
    lookX: 0.3,
    lookY: 0.0,
    lookZ: 0.0,

    corePosX: 1.55,
    corePosY: -0.05,
    corePosZ: 0.0,
    coreRotX: 0.15,
    coreRotY: 0.0,
    coreRotZ: 0.0,
    coreScale: 1.0,

    ringsScale: 1.0,
    ringsRotX: 0.55,
    ringsRotY: 0.2,
    ringsRotZ: 0.0,
    ringsOpacity: 0.45,
    wireOpacity: 0.18,

    uScrollProgress: 0.0,
    uNoiseStrength: 0.24,
    uDistortion: 1.35,
    uFresnelIntensity: 1.25,
  };
}
