import * as THREE from 'three';
import { createFluidSim } from './fluid';
import { atmosphereFragment, atmosphereVertex } from './shaders/atmosphere';

export interface AtmosphereHandle {
  dispose: () => void;
}

interface AtmosphereOptions {
  canvas: HTMLCanvasElement;
  container: HTMLElement;
}

type AtmosphereUniforms = {
  uTime: THREE.IUniform<number>;
  uResolution: THREE.IUniform<THREE.Vector2>;
  uVelocity: THREE.IUniform<THREE.Texture | null>;
  uDye: THREE.IUniform<THREE.Texture | null>;
  uColorBg: THREE.IUniform<THREE.Vector3>;
  uColorDeep: THREE.IUniform<THREE.Vector3>;
  uColorMid: THREE.IUniform<THREE.Vector3>;
  uColorLight: THREE.IUniform<THREE.Vector3>;
};

const MAX_DPR = 1.5;
const MAX_FRAME_DELTA = 0.1;
/** Quanto do movimento do mouse vira velocidade no fluido. */
const SPLAT_FORCE = 0.6;
/** Quanto do movimento do mouse vira "tinta" (clamp em 1). */
const DYE_GAIN = 6;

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
export function createAtmosphere({ canvas, container }: AtmosphereOptions): AtmosphereHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
  } catch {
    return null;
  }

  const aspectOf = () => container.clientWidth / Math.max(container.clientHeight, 1);
  const sim = createFluidSim(renderer, aspectOf());

  const style = getComputedStyle(document.documentElement);
  const uniforms: AtmosphereUniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uVelocity: { value: sim.velocity },
    uDye: { value: sim.dye },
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
    sim.resize(aspectOf());
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  // Movimento do mouse acumulado entre frames, aplicado como um único splat.
  const pending = { x: 0, y: 0, dx: 0, dy: 0, active: false };
  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    if (rect.height === 0) return;
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) return;
    pending.x = (e.clientX - rect.left) / rect.width;
    pending.y = 1 - (e.clientY - rect.top) / rect.height;
    pending.dx += e.movementX / rect.height;
    pending.dy -= e.movementY / rect.height;
    pending.active = true;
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

    if (pending.active && delta > 0) {
      const amount = Math.min(Math.hypot(pending.dx, pending.dy) * DYE_GAIN, 1);
      sim.splat(
        pending.x,
        pending.y,
        (pending.dx / delta) * SPLAT_FORCE,
        (pending.dy / delta) * SPLAT_FORCE,
        amount,
      );
      pending.dx = 0;
      pending.dy = 0;
      pending.active = false;
    }

    sim.step(delta);
    uniforms.uVelocity.value = sim.velocity;
    uniforms.uDye.value = sim.dye;
    renderer.setRenderTarget(null);
    renderer.render(scene, camera);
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
      sim.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
