'use client';
import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { BladeTransition } from './BladeTransition';
import { HeroContent } from './HeroContent';
import { ProfileReveal } from './ProfileReveal';

export function HeroScrollExperience() {
  const containerRef = useRef(null);
  const blades = { blade1: useRef<HTMLDivElement>(null!), blade2: useRef<HTMLDivElement>(null!), blade3: useRef<HTMLDivElement>(null!) };
  const heroRef = useRef(null);
  const profileRef = useRef(null);
  const nameRef = useRef(null);
  const titleRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: 0.5,
      }
    });

    tl.to([blades.blade1.current, blades.blade2.current, blades.blade3.current], { x: "150%", y: "-150%", stagger: 0.1 })
      .to(".hero-layer", { autoAlpha: 0 }, 0)
      .to(".profile-layer", { autoAlpha: 1 }, 0.5);

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[#09090b]">
        <BladeTransition blades={blades} />
        <HeroContent forwardRef={heroRef} />
        <ProfileReveal forwardRef={profileRef} nameRef={nameRef} titleRef={titleRef} />
    </section>
  );
}