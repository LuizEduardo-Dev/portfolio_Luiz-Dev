'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useLanguage } from '@/context/LanguageContext';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { DURATION, EASE } from '@/lib/motion/tokens';

type CursorMode = 'default' | 'pointer' | 'magnetic' | 'view' | 'input' | 'hidden';

const INTERACTIVE_SELECTOR =
  '[data-cursor], a, button, [role="button"], input, textarea, select';

function resolveTarget(target: EventTarget | null): { mode: CursorMode; label?: string } {
  if (!(target instanceof Element)) return { mode: 'default' };
  const match = target.closest(INTERACTIVE_SELECTOR);
  if (!match) return { mode: 'default' };

  const explicit = match.getAttribute('data-cursor');
  if (explicit === 'hidden') return { mode: 'hidden' };
  if (explicit === 'view') {
    return { mode: 'view', label: match.getAttribute('data-cursor-label') ?? undefined };
  }
  if (explicit === 'magnetic') return { mode: 'magnetic' };
  if (explicit === 'pointer') return { mode: 'pointer' };

  const tag = match.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return { mode: 'input' };
  }
  return { mode: 'pointer' };
}

/**
 * Cursor seguidor sutil (anel fino + ponto central), mantendo o cursor
 * nativo visível. Ativo somente no desktop com mouse fino e sem
 * `prefers-reduced-motion`. Usa event delegation para funcionar em
 * elementos dinâmicos e transições de rota.
 */
export function CustomCursor() {
  const { t } = useLanguage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const defaultViewLabelRef = useRef(t.navUi.cursorView);

  useEffect(() => {
    defaultViewLabelRef.current = t.navUi.cursorView;
  }, [t.navUi.cursorView]);

  useMotionContext(scopeRef, ({ desktop }) => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!desktop || !ring || !dot || !label) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    gsap.set(label, { xPercent: -50, yPercent: 120, autoAlpha: 0, scale: 0.9 });

    const ringX = gsap.quickTo(ring, 'x', { duration: DURATION.fast, ease: EASE.out });
    const ringY = gsap.quickTo(ring, 'y', { duration: DURATION.fast, ease: EASE.out });
    const dotX = gsap.quickTo(dot, 'x', { duration: DURATION.instant, ease: EASE.out });
    const dotY = gsap.quickTo(dot, 'y', { duration: DURATION.instant, ease: EASE.out });
    const labelX = gsap.quickTo(label, 'x', { duration: DURATION.fast, ease: EASE.out });
    const labelY = gsap.quickTo(label, 'y', { duration: DURATION.fast, ease: EASE.out });

    let visible = false;
    let currentMode: CursorMode = 'default';

    const applyMode = (mode: CursorMode, text?: string) => {
      currentMode = mode;

      if (mode === 'hidden') {
        gsap.to([ring, dot, label], { autoAlpha: 0, duration: DURATION.fast, ease: EASE.out });
        return;
      }

      if (mode === 'view') {
        label.textContent = text ?? defaultViewLabelRef.current;
        gsap.to(ring, {
          scale: 1.75,
          autoAlpha: 0.95,
          borderColor: 'var(--blue-300)',
          duration: DURATION.fast,
          ease: EASE.out,
        });
        gsap.to(dot, { autoAlpha: 0, scale: 0.4, duration: DURATION.instant, ease: EASE.out });
        gsap.to(label, { autoAlpha: 1, scale: 1, duration: DURATION.fast, ease: EASE.out });
        return;
      }

      gsap.to(label, { autoAlpha: 0, scale: 0.9, duration: DURATION.instant, ease: EASE.out });

      if (mode === 'magnetic') {
        gsap.to(ring, {
          scale: 1.5,
          autoAlpha: 0.9,
          borderColor: 'var(--blue-300)',
          duration: DURATION.fast,
          ease: EASE.out,
        });
        gsap.to(dot, { autoAlpha: 0.4, scale: 0.6, duration: DURATION.instant, ease: EASE.out });
      } else if (mode === 'pointer') {
        gsap.to(ring, {
          scale: 1.35,
          autoAlpha: 0.85,
          borderColor: 'var(--blue-300)',
          duration: DURATION.fast,
          ease: EASE.out,
        });
        gsap.to(dot, { autoAlpha: 0.8, scale: 0.8, duration: DURATION.instant, ease: EASE.out });
      } else if (mode === 'input') {
        gsap.to(ring, {
          scale: 0.7,
          autoAlpha: 0.35,
          borderColor: 'var(--blue-500)',
          duration: DURATION.fast,
          ease: EASE.out,
        });
        gsap.to(dot, { autoAlpha: 0, scale: 0.5, duration: DURATION.instant, ease: EASE.out });
      } else {
        gsap.to(ring, {
          scale: 1,
          autoAlpha: 0.6,
          borderColor: 'var(--blue-300)',
          duration: DURATION.fast,
          ease: EASE.out,
        });
        gsap.to(dot, { autoAlpha: 0.85, scale: 1, duration: DURATION.instant, ease: EASE.out });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
      labelX(e.clientX);
      labelY(e.clientY);

      if (!visible) {
        visible = true;
        const resolved = resolveTarget(e.target);
        applyMode(resolved.mode, resolved.label);
      }
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !visible) return;
      const resolved = resolveTarget(e.target);
      applyMode(resolved.mode, resolved.label);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !visible || currentMode === 'hidden') return;
      gsap.to(ring, { scale: 0.85, duration: DURATION.instant, ease: EASE.out });
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !visible) return;
      const resolved = resolveTarget(e.target);
      applyMode(resolved.mode, resolved.label);
    };

    const onHide = () => {
      visible = false;
      gsap.to([ring, dot, label], { autoAlpha: 0, duration: DURATION.fast, ease: EASE.out });
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onHide);
    window.addEventListener('blur', onHide);

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onHide);
      window.removeEventListener('blur', onHide);
    };
  });

  return (
    <div
      ref={scopeRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden overflow-hidden lg:block"
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-blue-300/60 opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-blue-300 opacity-0 will-change-transform"
      />
      <div
        ref={labelRef}
        className="fixed left-0 top-0 rounded-full border border-blue-500/40 bg-surface-2/95 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-text opacity-0 backdrop-blur-md will-change-transform"
      />
    </div>
  );
}
