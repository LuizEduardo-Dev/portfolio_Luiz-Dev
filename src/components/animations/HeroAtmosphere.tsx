'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { gsap } from '@/lib/gsap';
import { useIsDesktop } from '@/lib/motion/hooks/useMediaQuery';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { DURATION, EASE } from '@/lib/motion/tokens';
import type { AtmosphereHandle } from '@/lib/webgl/atmosphere';

interface HeroAtmosphereProps {
  /** Progresso 0–1 da timeline da hero; a névoa some quando as blades cobrem a tela. */
  progressRef: RefObject<number>;
}

// Fallback (mobile, reduced-motion, sem WebGL): gradiente CSS puro com os tokens.
const FALLBACK_GRADIENT =
  'radial-gradient(ellipse at 50% 45%, color-mix(in srgb, var(--blue-700) 45%, var(--bg)) 0%, var(--blue-900) 38%, var(--bg) 78%)';

export function HeroAtmosphere({ progressRef }: HeroAtmosphereProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const enabled = desktop && !reduced;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!enabled || !container || !canvas) return;

    let disposed = false;
    let handle: AtmosphereHandle | null = null;

    // Three.js e o shader só são baixados no desktop sem reduced-motion.
    import('@/lib/webgl/atmosphere').then(({ createAtmosphere }) => {
      if (disposed) return;
      handle = createAtmosphere({
        canvas,
        container,
        getIntensity: () => 1 - gsap.utils.clamp(0, 1, progressRef.current * 2),
      });
      if (handle) {
        gsap.to(canvas, { opacity: 1, duration: DURATION.slow, ease: EASE.out });
      }
    });

    return () => {
      disposed = true;
      handle?.dispose();
      gsap.killTweensOf(canvas);
      gsap.set(canvas, { opacity: 0 });
    };
  }, [enabled, progressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0" style={{ background: FALLBACK_GRADIENT }} />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-0" />
    </div>
  );
}
