import * as THREE from 'three';
import type { SceneRigState } from './rig';
import {
  coreFragment,
  coreVertex,
  ringFragment,
  ringVertex,
  wireFragment,
  wireVertex,
} from './shaders/core';

export interface SceneStageHandle {
  dispose: () => void;
}

interface SceneStageOptions {
  canvas: HTMLCanvasElement;
  getState: () => SceneRigState;
}

type CoreUniforms = {
  uTime: THREE.IUniform<number>;
  uScrollProgress: THREE.IUniform<number>;
  uNoiseStrength: THREE.IUniform<number>;
  uDistortion: THREE.IUniform<number>;
  uFresnelIntensity: THREE.IUniform<number>;
  uColorBg: THREE.IUniform<THREE.Vector3>;
  uColorDeep: THREE.IUniform<THREE.Vector3>;
  uColorMid: THREE.IUniform<THREE.Vector3>;
  uColorAccent: THREE.IUniform<THREE.Vector3>;
  uColorLight: THREE.IUniform<THREE.Vector3>;
};

type WireUniforms = {
  uWireOpacity: THREE.IUniform<number>;
  uColorAccent: THREE.IUniform<THREE.Vector3>;
  uColorLight: THREE.IUniform<THREE.Vector3>;
};

type RingUniforms = {
  uTime: THREE.IUniform<number>;
  uRingOpacity: THREE.IUniform<number>;
  uColorAccent: THREE.IUniform<THREE.Vector3>;
  uColorLight: THREE.IUniform<THREE.Vector3>;
};

const MAX_DPR = 1.25;
const MAX_DELTA = 0.05;
const POINTER_LERP = 0.05;
const POINTER_CAM_SHIFT = 0.22;
// 20 * (14 + 1)^2 = 4.500 triângulos: suave com recálculo de normais e leve em GPUs integradas.
const CORE_SUBDIVISION = 14;

function readToken(style: CSSStyleDeclaration, name: string): THREE.Vector3 {
  const hex = style.getPropertyValue(name).trim().replace('#', '');
  const value = parseInt(hex, 16);
  return new THREE.Vector3(
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  );
}

/**
 * Stage 3D persistente em Three.js puro:
 * Núcleo procedural + shell geodésico wireframe + 2 anéis orbitais.
 * Retorna `null` se WebGL não estiver disponível (fallback CSS permanece).
 */
export function createSceneStage({
  canvas,
  getState,
}: SceneStageOptions): SceneStageHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: window.devicePixelRatio <= 1,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_DPR));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const initial = getState();
  const camera = new THREE.PerspectiveCamera(
    initial.fov,
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    100,
  );

  const style = getComputedStyle(document.documentElement);
  const colorBg = readToken(style, '--bg');
  const colorDeep = readToken(style, '--blue-900');
  const colorMid = readToken(style, '--blue-700');
  const colorAccent = readToken(style, '--blue-500');
  const colorLight = readToken(style, '--blue-300');

  // 1. Núcleo procedural (Icosahedron detail 28 + Vertex/Fragment GLSL próprios)
  const coreUniforms: CoreUniforms = {
    uTime: { value: 0 },
    uScrollProgress: { value: initial.uScrollProgress },
    uNoiseStrength: { value: initial.uNoiseStrength },
    uDistortion: { value: initial.uDistortion },
    uFresnelIntensity: { value: initial.uFresnelIntensity },
    uColorBg: { value: colorBg },
    uColorDeep: { value: colorDeep },
    uColorMid: { value: colorMid },
    uColorAccent: { value: colorAccent },
    uColorLight: { value: colorLight },
  };

  const coreGeometry = new THREE.IcosahedronGeometry(1.1, CORE_SUBDIVISION);
  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: coreUniforms,
    vertexShader: coreVertex,
    fragmentShader: coreFragment,
  });
  const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);

  // 2. Shell geodésico wireframe sutil
  const wireUniforms: WireUniforms = {
    uWireOpacity: { value: initial.wireOpacity },
    uColorAccent: { value: colorAccent },
    uColorLight: { value: colorLight },
  };
  const wireGeometry = new THREE.IcosahedronGeometry(1.38, 2);
  const wireMaterial = new THREE.ShaderMaterial({
    uniforms: wireUniforms,
    vertexShader: wireVertex,
    fragmentShader: wireFragment,
    wireframe: true,
    transparent: true,
    depthWrite: false,
  });
  const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);

  // 3. Dois anéis orbitais minimalistas
  const ringUniforms: RingUniforms = {
    uTime: { value: 0 },
    uRingOpacity: { value: initial.ringsOpacity },
    uColorAccent: { value: colorAccent },
    uColorLight: { value: colorLight },
  };
  const ringInnerGeo = new THREE.TorusGeometry(1.78, 0.0045, 6, 64);
  const ringOuterGeo = new THREE.TorusGeometry(2.18, 0.0035, 6, 64);
  const ringMaterial = new THREE.ShaderMaterial({
    uniforms: ringUniforms,
    vertexShader: ringVertex,
    fragmentShader: ringFragment,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const ringInner = new THREE.Mesh(ringInnerGeo, ringMaterial);
  const ringOuter = new THREE.Mesh(ringOuterGeo, ringMaterial);
  ringOuter.rotation.set(Math.PI * 0.36, Math.PI * 0.22, 0);

  const ringsGroup = new THREE.Group();
  ringsGroup.add(ringInner, ringOuter);

  const centerpiece = new THREE.Group();
  centerpiece.add(coreMesh, wireMesh, ringsGroup);
  scene.add(centerpiece);

  const resize = () => {
    const w = window.innerWidth;
    const h = Math.max(window.innerHeight, 1);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Micro-parallax suave do ponteiro somado à câmera sem conflitar com o scroll.
  const pointerTarget = new THREE.Vector2(0, 0);
  const pointerCurrent = new THREE.Vector2(0, 0);
  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    pointerTarget.set(
      (e.clientX / window.innerWidth - 0.5) * 2,
      -(e.clientY / window.innerHeight - 0.5) * 2,
    );
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const lookAtTarget = new THREE.Vector3();
  let tabVisible = !document.hidden;
  let frame = 0;
  let last = 0;
  let elapsed = 0;

  const loop = (now: number) => {
    const dt = Math.min((now - last) / 1000, MAX_DELTA);
    last = now;
    elapsed += dt;

    pointerCurrent.lerp(pointerTarget, POINTER_LERP);
    const s = getState();

    // Câmera: posição + micro-parallax + fov + lookAtTarget
    camera.position.set(
      s.camX + pointerCurrent.x * POINTER_CAM_SHIFT,
      s.camY + pointerCurrent.y * POINTER_CAM_SHIFT * 0.7,
      s.camZ,
    );
    if (Math.abs(camera.fov - s.fov) > 0.01) {
      camera.fov = s.fov;
      camera.updateProjectionMatrix();
    }
    lookAtTarget.set(s.lookX, s.lookY, s.lookZ);
    camera.lookAt(lookAtTarget);

    // Transformações do núcleo, shell e anéis orbitais
    centerpiece.position.set(s.corePosX, s.corePosY, s.corePosZ);
    centerpiece.scale.setScalar(s.coreScale);

    coreMesh.rotation.set(
      s.coreRotX + elapsed * 0.06,
      s.coreRotY + elapsed * 0.1,
      s.coreRotZ,
    );
    wireMesh.rotation.set(
      s.coreRotX * 0.7 - elapsed * 0.04,
      s.coreRotY * 0.85 + elapsed * 0.07,
      s.coreRotZ,
    );

    ringsGroup.scale.setScalar(s.ringsScale);
    ringsGroup.rotation.set(
      s.ringsRotX + elapsed * 0.04,
      s.ringsRotY - elapsed * 0.06,
      s.ringsRotZ,
    );

    // Uniforms reativos ao tempo e ao scroll
    coreUniforms.uTime.value = elapsed;
    coreUniforms.uScrollProgress.value = s.uScrollProgress;
    coreUniforms.uNoiseStrength.value = s.uNoiseStrength;
    coreUniforms.uDistortion.value = s.uDistortion;
    coreUniforms.uFresnelIntensity.value = s.uFresnelIntensity;

    wireUniforms.uWireOpacity.value = s.wireOpacity;
    ringUniforms.uTime.value = elapsed;
    ringUniforms.uRingOpacity.value = s.ringsOpacity;

    renderer.render(scene, camera);
    frame = requestAnimationFrame(loop);
  };

  const sync = () => {
    if (tabVisible && frame === 0) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else if (!tabVisible && frame !== 0) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const onVisibility = () => {
    tabVisible = !document.hidden;
    sync();
  };
  document.addEventListener('visibilitychange', onVisibility);
  sync();

  return {
    dispose: () => {
      if (frame !== 0) cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.remove(centerpiece);
      coreGeometry.dispose();
      coreMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      ringInnerGeo.dispose();
      ringOuterGeo.dispose();
      ringMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
