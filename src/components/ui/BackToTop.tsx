'use client';

import { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { gsap } from '@/lib/gsap';
import { Magnetic } from '@/components/animations/Magnetic';
import { useLanguage } from '@/context/LanguageContext';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { DISTANCE, DURATION, EASE } from '@/lib/motion/tokens';

export function BackToTop() {
  const { t } = useLanguage();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const reduced = useReducedMotion();

  useMotionContext(wrapperRef, ({ full }) => {
    const el = wrapperRef.current;
    if (!el) return;

    if (!full) {
      gsap.set(el, { autoAlpha: 1, y: 0, scale: 1 });
      return;
    }

    gsap.fromTo(
      el,
      { autoAlpha: 0, scale: 0.85, y: DISTANCE.sm },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: DURATION.base,
        ease: EASE.out,
        scrollTrigger: {
          trigger: document.body,
          start: '100vh top',
          toggleActions: 'play none none reverse',
        },
      },
    );
  });

  const handleScrollToTop = () => {
    if (lenis && !reduced) {
      lenis.scrollTo(0, {
        duration: DURATION.hero,
        easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="fixed bottom-8 right-6 z-40 invisible md:bottom-10 md:right-10"
    >
      <Magnetic strength={0.22}>
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label={t.contactUi.backToTopAria}
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface/85 text-blue-300 backdrop-blur-xl transition-colors hover:border-blue-500/70 hover:bg-blue-500 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 cursor-pointer"
        >
          <ArrowUp
            aria-hidden="true"
            size={20}
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </button>
      </Magnetic>
    </div>
  );
}
