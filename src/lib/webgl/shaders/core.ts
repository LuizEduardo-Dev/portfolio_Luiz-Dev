/**
 * Shaders GLSL próprios da Escultura Procedural V3:
 * - Núcleo: 3D Simplex Noise no Vertex Shader com recálculo de normais +
 *   profundidade metálica escura e Fresnel no Fragment Shader.
 * - Shell geodésico wireframe + Anéis orbitais minimalistas.
 * Todas as cores vêm dos tokens CSS da paleta V3.
 */

export const coreVertex = /* glsl */ `
  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uNoiseStrength;
  uniform float uDistortion;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  // 3D Simplex Noise (Ashima Arts)
  vec4 permute(vec4 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }
  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(
      permute(
        permute(i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0)
      )
      + i.x + vec4(0.0, i1.x, i2.x, 1.0)
    );

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float evaluateDisplacement(vec3 pos) {
    float flow = uTime * 0.22 + uScrollProgress * 1.4;
    float n1 = snoise(pos * uDistortion + vec3(flow * 0.4, -flow * 0.25, flow * 0.3));
    float n2 = snoise(pos * (uDistortion * 2.15) - vec3(flow * 0.35, flow * 0.45, -flow * 0.2)) * 0.35;
    return (n1 + n2) * uNoiseStrength;
  }

  void main() {
    float disp = evaluateDisplacement(position);
    vec3 displaced = position + normal * disp;

    // Recálculo de normal via base ortonormal (tangente/bitangente) para Fresnel preciso.
    vec3 up = abs(normal.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(up, normal));
    vec3 bitangent = normalize(cross(normal, tangent));

    float eps = 0.025;
    vec3 pT = position + tangent * eps;
    vec3 pB = position + bitangent * eps;
    vec3 displacedT = pT + normalize(pT) * evaluateDisplacement(pT);
    vec3 displacedB = pB + normalize(pB) * evaluateDisplacement(pB);

    vec3 recomputedNormal = normalize(cross(displacedT - displaced, displacedB - displaced));
    if (dot(recomputedNormal, normal) < 0.0) {
      recomputedNormal = -recomputedNormal;
    }

    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * recomputedNormal);
    vDisplacement = disp;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const coreFragment = /* glsl */ `
  uniform float uFresnelIntensity;
  uniform float uScrollProgress;
  uniform vec3 uColorBg;
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorAccent;
  uniform vec3 uColorLight;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);

    // Iluminação industrial direcional + contra-luz fria.
    vec3 keyLight = normalize(vec3(2.5, 3.2, 4.0));
    vec3 rimLight = normalize(vec3(-3.0, -1.5, -2.0));

    float diffuse = max(dot(N, keyLight), 0.0);
    float backRim = max(dot(N, rimLight), 0.0);

    vec3 H = normalize(keyLight + V);
    float spec = pow(max(dot(N, H), 0.0), 36.0);

    // Efeito Fresnel para borda metálica iluminada.
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.8) * uFresnelIntensity;

    // Base metálica escura reagindo à altura da deformação.
    float crest = smoothstep(-0.28, 0.32, vDisplacement);
    vec3 baseCol = mix(uColorBg, uColorDeep, 0.35 + diffuse * 0.65);
    baseCol = mix(baseCol, uColorMid, crest * 0.55 + backRim * 0.28);

    // Reflexo especular contido + borda Fresnel azul.
    vec3 col = baseCol;
    col += uColorAccent * fresnel * 0.62;
    col += uColorLight * pow(1.0 - ndotv, 5.0) * uFresnelIntensity * 0.48;
    col += uColorLight * spec * 0.26;

    // Leve resposta de brilho ao progresso do scroll sem saturar.
    col = mix(col, col * 1.08, uScrollProgress * 0.25);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const wireVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const wireFragment = /* glsl */ `
  uniform float uWireOpacity;
  uniform vec3 uColorAccent;
  uniform vec3 uColorLight;

  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float edge = pow(1.0 - abs(dot(N, V)), 1.6);
    vec3 col = mix(uColorAccent, uColorLight, edge);
    gl_FragColor = vec4(col, uWireOpacity * (0.35 + edge * 0.65));
  }
`;

export const ringVertex = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const ringFragment = /* glsl */ `
  uniform float uTime;
  uniform float uRingOpacity;
  uniform vec3 uColorAccent;
  uniform vec3 uColorLight;

  varying vec2 vUv;

  void main() {
    // Pulso luminoso sutil correndo ao longo do anel orbital.
    float wave = 0.5 + 0.5 * sin(vUv.x * 6.2831853 * 2.0 - uTime * 0.6);
    vec3 col = mix(uColorAccent, uColorLight, smoothstep(0.4, 1.0, wave));
    float alpha = uRingOpacity * (0.28 + 0.72 * smoothstep(0.15, 0.95, wave));
    gl_FragColor = vec4(col, alpha);
  }
`;
