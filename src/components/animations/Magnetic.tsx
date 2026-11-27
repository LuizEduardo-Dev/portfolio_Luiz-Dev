'use client';

import { useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { DURATION, EASE, INTERACTION } from '@/lib/motion/tokens';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  /** Desloca levemente o conteúdo interno para profundidade extra no desktop. */
  innerParallax?: boolean;
}

/**
 * Wrapper magnético reutilizável. Ativo somente no desktop com mouse
 * e sem `prefers-reduced-motion`. Marca `data-cursor="magnetic"` para
 * coordenação com o `CustomCursor`.
 */
export function Magnetic({
  children,
  className,
  strength = INTERACTION.magneticStrength,
  innerParallax = false,
}: MagneticProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useMotionContext(
    outerRef,
    ({ desktop }) => {
      const outer = outerRef.current;
      if (!outer || !desktop) return;

      const xTo = gsap.quickTo(outer, 'x', { duration: DURATION.base, ease: EASE.out });
      const yTo = gsap.quickTo(outer, 'y', { duration: DURATION.base, ease: EASE.out });

      const inner = innerParallax ? innerRef.current : null;
      const innerXTo = inner
        ? gsap.quickTo(inner, 'x', { duration: DURATION.base, ease: EASE.out })
        : null;
      const innerYTo = inner
        ? gsap.quickTo(inner, 'y', { duration: DURATION.base, ease: EASE.out })
        : null;

      const onMove = (e: PointerEvent) => {
        const rect = outer.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
        xTo(dx);
        yTo(dy);
        innerXTo?.(dx * INTERACTION.magneticInnerRatio);
        innerYTo?.(dy * INTERACTION.magneticInnerRatio);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
        innerXTo?.(0);
        innerYTo?.(0);
      };

      outer.addEventListener('pointermove', onMove);
      outer.addEventListener('pointerleave', onLeave);
      return () => {
        outer.removeEventListener('pointermove', onMove);
        outer.removeEventListener('pointerleave', onLeave);
      };
    },
    [strength, innerParallax],
  );

  return (
    <div
      ref={outerRef}
      data-cursor="magnetic"
      className={className ? `inline-flex ${className}` : 'inline-flex'}
    >
      {innerParallax ? (
        <span ref={innerRef} className="inline-flex items-center justify-center">
          {children}
        </span>
      ) : (
        children
      )}
    </div>
  );
}
