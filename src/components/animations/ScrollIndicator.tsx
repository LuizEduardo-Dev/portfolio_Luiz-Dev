'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { DURATION, EASE, STAGGER } from '@/lib/motion/tokens';

export function ScrollIndicator() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const isHome = pathname === '/';

  useMotionContext(
    containerRef,
    ({ full }) => {
      const el = containerRef.current;
      if (!isHome || !el) return;

      if (full) {
        gsap.fromTo(
          '.chevron',
          { y: -4, opacity: 0.25 },
          {
            y: 4,
            opacity: 1,
            duration: DURATION.base,
            repeat: -1,
            ease: EASE.inOut,
            yoyo: true,
            stagger: STAGGER.loose,
          },
        );
      }

      const hero = document.getElementById('hero');
      if (!hero) return;

      gsap.fromTo(
        el,
        { autoAlpha: 1, y: 0 },
        {
          autoAlpha: 0,
          y: 12,
          duration: full ? DURATION.fast : 0,
          ease: EASE.out,
          immediateRender: false,
          scrollTrigger: {
            trigger: hero,
            start: 'bottom 85%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    },
    [isHome],
  );

  if (!isHome) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-line bg-surface/80 px-5 py-2.5 backdrop-blur-xl"
    >
      <span className="font-mono text-[11px] tracking-[0.26em] text-text-muted uppercase">
        SYS_SCROLL // EXPLORE
      </span>

      <div className="flex flex-col -space-y-3">
        <ChevronDown className="chevron text-blue-300" size={16} strokeWidth={1.75} />
        <ChevronDown className="chevron text-blue-500" size={16} strokeWidth={1.75} />
      </div>
    </div>
  );
}
