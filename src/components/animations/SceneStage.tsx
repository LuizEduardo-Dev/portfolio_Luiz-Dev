'use client';

import { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useLanguage } from '@/context/LanguageContext';
import { useIsDesktop } from '@/lib/motion/hooks/useMediaQuery';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { DURATION, EASE } from '@/lib/motion/tokens';
import {
  clearPendingScrollTarget,
  readPendingScrollTarget,
  readSavedProjectIndex,
  scrollToPosition,
} from '@/lib/utils/scrollNavigation';
import { buildMasterTimeline, measureActPositions } from '@/lib/webgl/acts';
import { createInitialRigState, type SceneRigState } from '@/lib/webgl/rig';
import type { SceneStageHandle } from '@/lib/webgl/sceneStage';

const FALLBACK_GRADIENT =
  'radial-gradient(ellipse at 65% 42%, color-mix(in srgb, var(--blue-700) 36%, var(--bg)) 0%, color-mix(in srgb, var(--blue-900) 50%, var(--bg)) 38%, var(--bg) 80%)';

/**
 * Stage 3D Persistente (fixed inset-0) + Master Timeline dirigida por scroll.
 * - Desktop sem reduced-motion: carrega Three.js sob demanda (idle) e executa o Camera Rig.
 * - Mobile / reduced-motion: mantém apenas o fallback radial CSS leve.
 */
export function SceneStage() {
  const { lang } = useLanguage();
  const lenis = useLenis();
  const scopeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rigRef = useRef<SceneRigState>(createInitialRigState());

  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const enabled = desktop && !reduced;

  // 1. Inicialização lazy e adiada (após o primeiro paint/idle) para não penalizar LCP/TBT.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!enabled || !canvas) return;

    let disposed = false;
    let handle: SceneStageHandle | null = null;
    let idleId: number | null = null;
    let rafId = 0;

    const boot = () => {
      if (disposed) return;
      import('@/lib/webgl/sceneStage').then(({ createSceneStage }) => {
        if (disposed) return;
        handle = createSceneStage({ canvas, getState: () => rigRef.current });
        if (handle) {
          gsap.to(canvas, { opacity: 1, duration: DURATION.slow, ease: EASE.out });
        }
      });
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(boot, { timeout: 1500 });
    } else {
      rafId = requestAnimationFrame(boot);
    }

    return () => {
      disposed = true;
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (rafId) cancelAnimationFrame(rafId);
      handle?.dispose();
      gsap.killTweensOf(canvas);
      gsap.set(canvas, { opacity: 0 });
    };
  }, [enabled]);

  // 2. Master Timeline do GSAP (5 atos ancorados nas seções reais + refresh no i18n).
  useMotionContext(
    scopeRef,
    ({ desktop: isDesktopFull }) => {
      if (!isDesktopFull) return;
      Object.assign(rigRef.current, createInitialRigState());
      ScrollTrigger.refresh();
      buildMasterTimeline(rigRef.current, measureActPositions());
    },
    [lang],
  );

  // 3. Reposiciona exatamente na seção/card desejado ao voltar de /projects/[slug].
  useEffect(() => {
    const targetId = readPendingScrollTarget();
    if (!targetId) return;

    let cancelled = false;
    let attempts = 0;
    let rafId = 0;

    const tryScroll = () => {
      if (cancelled) return;
      attempts += 1;

      ScrollTrigger.refresh();
      lenis?.resize();

      const projectsTrigger =
        targetId === 'projects' ? ScrollTrigger.getById('projects-pin') : undefined;
      const targetEl = document.getElementById(targetId);

      const needsPin = targetId === 'projects' && desktop && !reduced;
      if ((!targetEl || (needsPin && !projectsTrigger)) && attempts < 30) {
        rafId = requestAnimationFrame(tryScroll);
        return;
      }

      let destination: number | null = null;
      if (projectsTrigger) {
        const savedIdx = readSavedProjectIndex();
        const total = Math.max(1, targetEl?.querySelectorAll('.spatial-card').length ?? 1);
        const clampedIdx = Math.min(total - 1, Math.max(0, savedIdx));
        const span = projectsTrigger.end - projectsTrigger.start;
        const progress = total > 1 ? (clampedIdx / (total - 1)) * 0.72 : 0;
        destination = projectsTrigger.start + span * progress;
      } else if (targetEl) {
        destination = targetEl.getBoundingClientRect().top + window.scrollY;
      }

      if (destination === null) return;

      clearPendingScrollTarget();
      scrollToPosition(lenis, destination, reduced, true);
      ScrollTrigger.update();
    };

    rafId = requestAnimationFrame(() => {
      rafId = requestAnimationFrame(tryScroll);
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [lenis, desktop, reduced]);

  return (
    <div
      ref={scopeRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg"
    >
      <div className="absolute inset-0" style={{ background: FALLBACK_GRADIENT }} />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-0" />
    </div>
  );
}
