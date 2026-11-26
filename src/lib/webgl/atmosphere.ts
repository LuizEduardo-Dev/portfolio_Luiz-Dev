import * as THREE from 'three';
import { atmosphereFragment, atmosphereVertex } from './shaders/atmosphere';

export interface AtmosphereHandle {
  dispose: () => void;
}

interface AtmosphereOptions {
  canvas: HTMLCanvasElement;
  container: HTMLElement;
  /** Intensidade 0–1, lida a cada frame (cai conforme as blades cobrem a hero). */
  getIntensity: () => number;
}

type AtmosphereUniforms = {
  uTime: THREE.IUniform<number>;
  uResolution: THREE.IUniform<THREE.Vector2>;
  uPointer: THREE.IUniform<THREE.Vector2>;
  uIntensity: THREE.IUniform<number>;
  uColorBg: THREE.IUniform<THREE.Vector3>;
  uColorDeep: THREE.IUniform<THREE.Vector3>;
  uColorMid: THREE.IUniform<THREE.Vector3>;
  uColorLight: THREE.IUniform<THREE.Vector3>;
};

const MAX_DPR = 1.5;
const POINTER_LERP = 0.05;
const MAX_FRAME_DELTA = 0.1;

/** Lê um token `#rrggbb` do CSS e devolve valores sRGB 0–1 (o shader escreve sRGB direto). */
function readToken(style: CSSStyleDeclaration, name: string): THREE.Vector3 {
  const hex = style.getPropertyValue(name).trim().replace('#', '');
  const value = parseInt(hex, 16);
  return new THREE.Vector3(
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  );
}

/** Retorna `null` quando WebGL não está disponível (o fallback CSS permanece). */
export function createAtmosphere({
  canvas,
  container,
  getIntensity,
}: AtmosphereOptions): AtmosphereHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
  } catch {
    return null;
  }

  const style = getComputedStyle(document.documentElement);
  const uniforms: AtmosphereUniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uIntensity: { value: 1 },
    uColorBg: { value: readToken(style, '--bg') },
    uColorDeep: { value: readToken(style, '--blue-900') },
    uColorMid: { value: readToken(style, '--blue-700') },
    uColorLight: { value: readToken(style, '--blue-300') },
  };

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: atmosphereVertex,
    fragmentShader: atmosphereFragment,
    depthTest: false,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_DPR));

  const resize = () => {
    const { clientWidth, clientHeight } = container;
    renderer.setSize(clientWidth, clientHeight, false);
    const buffer = renderer.getDrawingBufferSize(new THREE.Vector2());
    uniforms.uResolution.value.copy(buffer);
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const pointerTarget = new THREE.Vector2(0, 0);
  const onPointerMove = (e: PointerEvent) => {
    pointerTarget.set(
      (e.clientX / window.innerWidth - 0.5) * 2,
      -(e.clientY / window.innerHeight - 0.5) * 2,
    );
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  // Pausa fora da viewport e com a aba oculta.
  let inView = true;
  let tabVisible = !document.hidden;
  let frame = 0;
  let last = 0;

  const loop = (now: number) => {
    const delta = Math.min((now - last) / 1000, MAX_FRAME_DELTA);
    last = now;
    uniforms.uTime.value += delta;
    uniforms.uPointer.value.lerp(pointerTarget, POINTER_LERP);
    const intensity = getIntensity();
    uniforms.uIntensity.value = intensity;
    if (intensity > 0.001) renderer.render(scene, camera);
    frame = requestAnimationFrame(loop);
  };

  const sync = () => {
    const shouldRun = inView && tabVisible;
    if (shouldRun && frame === 0) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else if (!shouldRun && frame !== 0) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const intersection = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  });
  intersection.observe(container);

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
      intersection.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
