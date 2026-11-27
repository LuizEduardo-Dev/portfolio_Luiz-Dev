import * as THREE from 'three';

/** Lê um token `#rrggbb` do CSS e devolve valores sRGB 0–1 para uniforms GLSL. */
export function readCssColorToken(style: CSSStyleDeclaration, name: string): THREE.Vector3 {
  const hex = style.getPropertyValue(name).trim().replace('#', '');
  const value = parseInt(hex, 16);
  return new THREE.Vector3(
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  );
}
