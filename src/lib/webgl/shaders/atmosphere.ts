export const atmosphereVertex = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Névoa azul fluida (fbm com domain warping) deformada e iluminada pela
 * simulação de fluido (velocidade + tinta) que o mouse agita. Ondas
 * concêntricas muito sutis (referência Aether 1) e poeira esparsa.
 */
export const atmosphereFragment = /* glsl */ `
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform sampler2D uVelocity;
  uniform sampler2D uDye;
  uniform vec3 uColorBg;
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorLight;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(17.1, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / uResolution.y;

    vec2 vel = texture2D(uVelocity, uv).xy;
    float dye = clamp(texture2D(uDye, uv).x, 0.0, 1.0);

    vec2 p = uv - 0.5;
    p.x *= aspect;
    p -= vel * 0.1;

    float t = uTime * 0.05;
    vec2 q = vec2(fbm(p * 1.6 + t), fbm(p * 1.6 + vec2(5.2, 1.3) - t));
    q += vel * 0.2;
    float f = fbm(p * 1.4 + 2.0 * q + t * 0.5);

    float fog = smoothstep(0.25, 0.85, f);

    float r = length(p);
    float rings = sin(r * 14.0 - uTime * 0.35 + f * 3.0) * 0.5 + 0.5;
    rings = smoothstep(0.35, 1.0, rings) * smoothstep(0.9, 0.1, r) * 0.35;

    vec3 col = mix(uColorBg, uColorDeep, fog);
    col = mix(col, uColorMid, fog * fog * 0.8 + rings * 0.5);
    col += uColorLight * rings * 0.15 * fog;

    // Rastro do fluido: luz azul suave onde o mouse passou.
    col = mix(col, uColorMid, dye * 0.7);
    col += uColorLight * dye * dye * 0.25;

    float vig = smoothstep(0.95, 0.25, length(uv - 0.5) * 1.2);
    col = mix(uColorBg, col, vig);

    vec2 cell = floor(gl_FragCoord.xy / 3.0);
    float h = hash(cell);
    float twinkle = 0.5 + 0.5 * sin(uTime * 0.7 + h * 50.0);
    col += uColorLight * step(0.9965, h) * twinkle * 0.55;

    gl_FragColor = vec4(col, 1.0);
  }
`;
