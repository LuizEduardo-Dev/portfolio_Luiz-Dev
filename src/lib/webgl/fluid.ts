import * as THREE from 'three';
import {
  advectionFragment,
  curlFragment,
  divergenceFragment,
  fluidVertex,
  gradientSubtractFragment,
  pressureFragment,
  scaleFragment,
  splatFragment,
  vorticityFragment,
} from './shaders/fluid';

export interface FluidSim {
  /** Posição em uv (0–1), velocidade em alturas/s e quantidade de "tinta" (0–1). */
  splat: (x: number, y: number, vx: number, vy: number, amount: number) => void;
  step: (dt: number) => void;
  readonly velocity: THREE.Texture;
  readonly dye: THREE.Texture;
  resize: (aspect: number) => void;
  dispose: () => void;
}

const SIM_HEIGHT = 128;
const DYE_HEIGHT = 256;
const PRESSURE_ITERATIONS = 14;
const PRESSURE_DECAY = 0.8;
const VELOCITY_DISSIPATION = 0.6;
const DYE_DISSIPATION = 1.0;
const CURL_STRENGTH = 18;
const SPLAT_RADIUS = 0.0035;
const MAX_DT = 0.033;

type Uniforms = Record<string, THREE.IUniform>;

interface DoubleTarget {
  read: THREE.WebGLRenderTarget;
  write: THREE.WebGLRenderTarget;
  width: number;
  height: number;
  swap: () => void;
  dispose: () => void;
}

function createTarget(width: number, height: number): THREE.WebGLRenderTarget {
  return new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    depthBuffer: false,
    stencilBuffer: false,
  });
}

function createDouble(width: number, height: number): DoubleTarget {
  const pair: DoubleTarget = {
    read: createTarget(width, height),
    write: createTarget(width, height),
    width,
    height,
    swap() {
      const tmp = pair.read;
      pair.read = pair.write;
      pair.write = tmp;
    },
    dispose() {
      pair.read.dispose();
      pair.write.dispose();
    },
  };
  return pair;
}

export function createFluidSim(renderer: THREE.WebGLRenderer, initialAspect: number): FluidSim {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const geometry = new THREE.PlaneGeometry(2, 2);
  const mesh = new THREE.Mesh(geometry);
  mesh.frustumCulled = false;
  scene.add(mesh);

  const makeMaterial = (fragmentShader: string, uniforms: Uniforms) =>
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: fluidVertex,
      fragmentShader,
      depthTest: false,
      depthWrite: false,
    });

  const tex = (): THREE.IUniform => ({ value: null });
  const vec2 = (): THREE.IUniform => ({ value: new THREE.Vector2() });

  const advection = makeMaterial(advectionFragment, {
    uVelocity: tex(),
    uSource: tex(),
    uScale: vec2(),
    uDt: { value: 0 },
    uDissipation: { value: 0 },
  });
  const curl = makeMaterial(curlFragment, { uVelocity: tex(), uTexel: vec2() });
  const vorticity = makeMaterial(vorticityFragment, {
    uVelocity: tex(),
    uCurl: tex(),
    uTexel: vec2(),
    uCurlStrength: { value: CURL_STRENGTH },
    uDt: { value: 0 },
  });
  const divergence = makeMaterial(divergenceFragment, { uVelocity: tex(), uTexel: vec2() });
  const pressureMat = makeMaterial(pressureFragment, {
    uPressure: tex(),
    uDivergence: tex(),
    uTexel: vec2(),
  });
  const gradient = makeMaterial(gradientSubtractFragment, {
    uPressure: tex(),
    uVelocity: tex(),
    uTexel: vec2(),
  });
  const scale = makeMaterial(scaleFragment, { uTexture: tex(), uValue: { value: PRESSURE_DECAY } });
  const splatMat = makeMaterial(splatFragment, {
    uTarget: tex(),
    uAspect: { value: 1 },
    uValue: { value: new THREE.Vector3() },
    uPoint: vec2(),
    uRadius: { value: SPLAT_RADIUS },
  });

  const materials = [advection, curl, vorticity, divergence, pressureMat, gradient, scale, splatMat];

  let aspect = initialAspect;
  let velocity: DoubleTarget;
  let dye: DoubleTarget;
  let pressure: DoubleTarget;
  let divergenceTarget: THREE.WebGLRenderTarget;
  let curlTarget: THREE.WebGLRenderTarget;

  const build = () => {
    const simWidth = Math.max(2, Math.round(SIM_HEIGHT * aspect));
    const dyeWidth = Math.max(2, Math.round(DYE_HEIGHT * aspect));
    velocity = createDouble(simWidth, SIM_HEIGHT);
    pressure = createDouble(simWidth, SIM_HEIGHT);
    dye = createDouble(dyeWidth, DYE_HEIGHT);
    divergenceTarget = createTarget(simWidth, SIM_HEIGHT);
    curlTarget = createTarget(simWidth, SIM_HEIGHT);
  };

  const destroy = () => {
    velocity.dispose();
    pressure.dispose();
    dye.dispose();
    divergenceTarget.dispose();
    curlTarget.dispose();
  };

  build();

  const run = (
    material: THREE.ShaderMaterial,
    target: THREE.WebGLRenderTarget,
    values: Record<string, unknown>,
  ) => {
    for (const key of Object.keys(values)) {
      const uniform = material.uniforms[key];
      const value: unknown = values[key];
      if (value instanceof THREE.Vector2 && uniform.value instanceof THREE.Vector2) {
        uniform.value.copy(value);
      } else {
        uniform.value = value;
      }
    }
    mesh.material = material;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
  };

  const texel = (t: { width: number; height: number }) => new THREE.Vector2(1 / t.width, 1 / t.height);
  const velocityScale = () => new THREE.Vector2(1 / aspect, 1);

  return {
    get velocity() {
      return velocity.read.texture;
    },
    get dye() {
      return dye.read.texture;
    },

    splat(x, y, vx, vy, amount) {
      const point = new THREE.Vector2(x, y);
      run(splatMat, velocity.write, {
        uTarget: velocity.read.texture,
        uAspect: aspect,
        uValue: new THREE.Vector3(vx, vy, 0),
        uPoint: point,
      });
      velocity.swap();
      run(splatMat, dye.write, {
        uTarget: dye.read.texture,
        uAspect: aspect,
        uValue: new THREE.Vector3(amount, 0, 0),
        uPoint: point,
      });
      dye.swap();
    },

    step(rawDt) {
      const dt = Math.min(rawDt, MAX_DT);
      const simTexel = texel(velocity);

      run(curl, curlTarget, { uVelocity: velocity.read.texture, uTexel: simTexel });
      run(vorticity, velocity.write, {
        uVelocity: velocity.read.texture,
        uCurl: curlTarget.texture,
        uTexel: simTexel,
        uDt: dt,
      });
      velocity.swap();

      run(divergence, divergenceTarget, { uVelocity: velocity.read.texture, uTexel: simTexel });

      run(scale, pressure.write, { uTexture: pressure.read.texture, uValue: PRESSURE_DECAY });
      pressure.swap();
      for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
        run(pressureMat, pressure.write, {
          uPressure: pressure.read.texture,
          uDivergence: divergenceTarget.texture,
          uTexel: simTexel,
        });
        pressure.swap();
      }

      run(gradient, velocity.write, {
        uPressure: pressure.read.texture,
        uVelocity: velocity.read.texture,
        uTexel: simTexel,
      });
      velocity.swap();

      run(advection, velocity.write, {
        uVelocity: velocity.read.texture,
        uSource: velocity.read.texture,
        uScale: velocityScale(),
        uDt: dt,
        uDissipation: VELOCITY_DISSIPATION,
      });
      velocity.swap();

      run(advection, dye.write, {
        uVelocity: velocity.read.texture,
        uSource: dye.read.texture,
        uScale: velocityScale(),
        uDt: dt,
        uDissipation: DYE_DISSIPATION,
      });
      dye.swap();

      renderer.setRenderTarget(null);
    },

    resize(nextAspect) {
      if (Math.abs(nextAspect - aspect) < 0.01) return;
      aspect = nextAspect;
      destroy();
      build();
    },

    dispose() {
      destroy();
      materials.forEach((m) => m.dispose());
      geometry.dispose();
      scene.remove(mesh);
    },
  };
}
