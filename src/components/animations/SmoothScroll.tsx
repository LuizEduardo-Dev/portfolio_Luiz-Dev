'use client';

import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';
import { ReactNode, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';

export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  const lenisRef = useRef<LenisRef>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    // Lenis obedece ao relógio do GSAP (autoRaf desligado).
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  useLenis(() => {
    ScrollTrigger.update();
  });

  return (
    <ReactLenis
      root
      ref={lenisRef}
      autoRaf={false}
      // reduced-motion: sem suavização de wheel; o scroll nativo assume.
      options={{ lerp: 0.1, duration: 1.5, smoothWheel: !reduced }}
    >
      {children}
    </ReactLenis>
  );
};
