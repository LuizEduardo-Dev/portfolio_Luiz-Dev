'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { DISTANCE, EASE, SCROLL } from '@/lib/motion/tokens';
import { HeroContent } from './HeroContent';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useMotionContext(sectionRef, ({ full, mobile }) => {
    const section = sectionRef.current;
    if (!section || !full || mobile) return;

    // Saída em profundidade do conteúdo da Hero sincronizada com o movimento do Ato 1 -> Ato 2.
    gsap.to('.hero-exit-target', {
      y: -DISTANCE.lg,
      scale: 0.94,
      autoAlpha: 0,
      ease: EASE.inOut,
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: SCROLL.scrub,
      },
    });
  });

  return (
    <section id="hero" ref={sectionRef} className="relative h-screen w-full overflow-hidden">
      <div className="hero-exit-target h-full w-full will-change-transform">
        <HeroContent />
      </div>
    </section>
  );
}
