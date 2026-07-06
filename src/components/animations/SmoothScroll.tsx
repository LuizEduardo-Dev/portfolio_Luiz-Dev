'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { ReactNode, useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // 1. Sincroniza o relógio interno do GSAP com o motor do Lenis
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    // Adiciona o Lenis no Game Loop do GSAP
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0); // Impede pulos ao trocar de abas

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  // 2. Avisa o GSAP sempre que o usuário mover a rodinha do mouse
  useLenis(() => {
    ScrollTrigger.update();
  });

  return (
    // autoRaf={false} é crucial aqui: dizemos ao Lenis para não usar o relógio do navegador, 
    // mas sim obedecer estritamente o relógio do GSAP (que configuramos no useEffect acima).
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }} ref={lenisRef} autoRaf={false}>
      {children}
    </ReactLenis>
  );
};