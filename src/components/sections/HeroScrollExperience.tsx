'use client';
import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { HeroAtmosphere } from '@/components/animations/HeroAtmosphere';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { EASE, SCROLL, STAGGER } from '@/lib/motion/tokens';
import { BladeTransition } from './BladeTransition';
import { HeroContent } from './HeroContent';
import { ProfileReveal } from './ProfileReveal';

const BLADE_EXIT = { x: '150%', y: '-150%' } as const;
const PROFILE_REVEAL_AT = 0.5;

export function HeroScrollExperience() {
  const containerRef = useRef<HTMLElement>(null);
  const blades = {
    blade1: useRef<HTMLDivElement>(null!),
    blade2: useRef<HTMLDivElement>(null!),
    blade3: useRef<HTMLDivElement>(null!),
  };
  const heroRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef(0);
  const reduced = useReducedMotion();

  useMotionContext(containerRef, ({ full, mobile }) => {
    progressRef.current = 0;
    if (!full) return; // reduced-motion: sem pin/scrub, camadas em fluxo normal

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: mobile ? SCROLL.heroMobile : SCROLL.heroDesktop,
        pin: true,
        scrub: SCROLL.scrub,
      },
      onUpdate: () => {
        progressRef.current = tl.progress();
      },
    });

    tl.to([blades.blade1.current, blades.blade2.current, blades.blade3.current], {
      ...BLADE_EXIT,
      ease: EASE.inOut,
      stagger: STAGGER.loose,
    })
      .to('.hero-layer', { autoAlpha: 0 }, 0)
      .to('.profile-layer', { autoAlpha: 1 }, PROFILE_REVEAL_AT);

    return () => {
      progressRef.current = 0;
    };
  });

  return (
    <section
      ref={containerRef}
      className={`relative w-full bg-bg ${reduced ? '' : 'h-screen'}`}
    >
      <HeroAtmosphere progressRef={progressRef} />
      <BladeTransition blades={blades} />
      <HeroContent forwardRef={heroRef} staticLayout={reduced} />
      <ProfileReveal
        forwardRef={profileRef}
        nameRef={nameRef}
        titleRef={titleRef}
        staticLayout={reduced}
      />
    </section>
  );
}
