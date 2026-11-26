'use client';

import { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useLanguage } from '@/context/LanguageContext';
import { useIsDesktop } from '@/lib/motion/hooks/useMediaQuery';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { DURATION, EASE, SCROLL } from '@/lib/motion/tokens';
import { createInitialRigState, type ActName, type SceneRigState } from '@/lib/webgl/rig';
import type { SceneStageHandle } from '@/lib/webgl/sceneStage';

const ACT_IDS: readonly ActName[] = ['hero', 'profile', 'projects', 'about', 'contact'];

// Fallback atmosférico em CSS puro (mobile, prefers-reduced-motion e sem WebGL).
const FALLBACK_GRADIENT =
  'radial-gradient(ellipse at 65% 42%, color-mix(in srgb, var(--blue-700) 36%, var(--bg)) 0%, color-mix(in srgb, var(--blue-900) 50%, var(--bg)) 38%, var(--bg) 80%)';

/**
 * Mede as frações reais (0..1) de início de cada ato no documento,
 * respeitando os pin-spacers criados pelas seções e mudanças de altura (i18n).
 */
function measureActPositions(): Record<ActName, number> {
  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const clamp01 = (v: number) => Math.min(0.96, Math.max(0, v));

  const fallback: Record<ActName, number> = {
    hero: 0,
    profile: 0.18,
    projects: 0.38,
    about: 0.68,
    contact: 0.86,
  };

  const measured = { ...fallback };
  let prev = 0;

  for (const id of ACT_IDS) {
    if (id === 'hero') {
      measured.hero = 0;
      continue;
    }
    const el = document.getElementById(id);
    if (!el) continue;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const ratio = clamp01(top / maxScroll);
    measured[id] = Math.max(prev + 0.04, ratio);
    prev = measured[id];
  }

  return measured;
}

/**
 * Stage 3D Persistente (fixed inset-0) + Master Timeline dirigida por scroll.
 * - Desktop sem reduced-motion: carrega Three.js sob demanda e executa o Camera Rig
 *   com 5 atos sincronizados (hero -> profile -> projects -> about -> contact).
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
        handle = createSceneStage({
          canvas,
          getState: () => rigRef.current,
        });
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

      const rig = rigRef.current;
      Object.assign(rig, createInitialRigState());

      // Garante que todos os pin-spacers e alturas de texto (PT/EN) estejam atualizados.
      ScrollTrigger.refresh();
      const pos = measureActPositions();

      const dHero = Math.max(0.05, pos.profile - pos.hero);
      const dProfile = Math.max(0.05, pos.projects - pos.profile);
      const dProjects = Math.max(0.08, pos.about - pos.projects);
      const dAbout = Math.max(0.05, pos.contact - pos.about);
      const dContact = Math.max(0.05, 1 - pos.contact);

      const tl = gsap.timeline({
        defaults: { ease: EASE.inOut },
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: SCROLL.masterScrub,
          invalidateOnRefresh: true,
        },
      });

      // ATO 1 — hero: plano amplo, dolly-in leve + pan lateral
      tl.addLabel('hero', pos.hero).to(
        rig,
        {
          camX: -0.6,
          camY: 0.35,
          camZ: 5.4,
          fov: 40,
          lookX: 0.2,
          lookY: 0.05,
          lookZ: 0.0,
          corePosX: 1.25,
          corePosY: 0.0,
          corePosZ: 0.0,
          coreRotX: 0.3,
          coreRotY: 0.8,
          coreRotZ: 0.1,
          coreScale: 1.05,
          ringsScale: 1.08,
          ringsRotX: 0.65,
          ringsRotY: 0.45,
          ringsOpacity: 0.5,
          wireOpacity: 0.2,
          uScrollProgress: 0.18,
          uNoiseStrength: 0.3,
          uDistortion: 1.55,
          uFresnelIntensity: 1.45,
          duration: dHero,
        },
        'hero',
      );

      // ATO 2 — profile: dolly-in + centralização com núcleo recuado como aura atrás da foto
      tl.addLabel('profile', pos.profile).to(
        rig,
        {
          camX: 0.0,
          camY: 0.0,
          camZ: 4.2,
          fov: 36,
          lookX: 0.0,
          lookY: 0.0,
          lookZ: 0.0,
          corePosX: 0.0,
          corePosY: 0.0,
          corePosZ: -1.45,
          coreRotX: 0.6,
          coreRotY: 2.1,
          coreRotZ: -0.15,
          coreScale: 0.96,
          ringsScale: 1.5,
          ringsRotX: 0.2,
          ringsRotY: 1.25,
          ringsRotZ: 0.15,
          ringsOpacity: 0.62,
          wireOpacity: 0.2,
          uScrollProgress: 0.38,
          uNoiseStrength: 0.18,
          uDistortion: 1.1,
          uFresnelIntensity: 1.8,
          duration: dProfile,
        },
        'profile',
      );

      // ATO 3 — projects: dolly-out + órbita contínua ~110° em 2 estágios
      tl.addLabel('projects', pos.projects)
        .to(
          rig,
          {
            camX: 2.6,
            camY: 1.35,
            camZ: 4.9,
            fov: 46,
            lookX: 0.0,
            lookY: -0.15,
            lookZ: -0.3,
            corePosX: 0.0,
            corePosY: -0.1,
            corePosZ: -1.0,
            coreRotX: 1.05,
            coreRotY: 3.7,
            coreRotZ: 0.2,
            coreScale: 1.02,
            ringsScale: 1.32,
            ringsRotX: 1.1,
            ringsRotY: 2.8,
            ringsRotZ: -0.2,
            ringsOpacity: 0.55,
            wireOpacity: 0.42,
            uScrollProgress: 0.53,
            uNoiseStrength: 0.36,
            uDistortion: 2.0,
            uFresnelIntensity: 1.65,
            duration: dProjects * 0.5,
          },
          'projects',
        )
        .to(
          rig,
          {
            camX: -2.4,
            camY: 0.9,
            camZ: 5.1,
            fov: 44,
            lookX: 0.0,
            lookY: 0.0,
            lookZ: -0.3,
            corePosX: 0.0,
            corePosY: -0.1,
            corePosZ: -1.2,
            coreRotX: 1.4,
            coreRotY: 5.2,
            coreRotZ: 0.35,
            coreScale: 0.95,
            ringsScale: 1.25,
            ringsRotX: 1.45,
            ringsRotY: 4.4,
            ringsRotZ: 0.25,
            ringsOpacity: 0.48,
            wireOpacity: 0.36,
            uScrollProgress: 0.68,
            uNoiseStrength: 0.42,
            uDistortion: 2.25,
            uFresnelIntensity: 1.55,
            duration: dProjects * 0.5,
          },
          pos.projects + dProjects * 0.5,
        );

      // ATO 4 — about: mergulho vertical (contra-plongée) + núcleo calmo à direita
      tl.addLabel('about', pos.about)
        .to(
          rig,
          {
            camX: -2.1,
            camY: -1.45,
            camZ: 4.3,
            fov: 40,
            lookX: 0.9,
            lookY: 0.55,
            lookZ: 0.0,
            corePosX: 1.7,
            corePosY: 0.35,
            corePosZ: -0.65,
            coreRotX: 1.75,
            coreRotY: 6.0,
            coreRotZ: 0.1,
            coreScale: 1.06,
            ringsScale: 1.12,
            ringsRotX: 0.75,
            ringsRotY: 5.1,
            ringsRotZ: 0.0,
            ringsOpacity: 0.32,
            wireOpacity: 0.18,
            uScrollProgress: 0.78,
            uNoiseStrength: 0.22,
            uDistortion: 1.25,
            uFresnelIntensity: 1.28,
            duration: dAbout * 0.5,
          },
          'about',
        )
        .to(
          rig,
          {
            camX: -1.6,
            camY: -1.1,
            camZ: 4.8,
            fov: 38,
            lookX: 0.7,
            lookY: 0.3,
            lookZ: 0.0,
            corePosX: 1.85,
            corePosY: 0.35,
            corePosZ: -0.6,
            coreRotX: 2.0,
            coreRotY: 6.8,
            coreRotZ: 0.0,
            coreScale: 1.12,
            ringsScale: 1.15,
            ringsRotX: 0.5,
            ringsRotY: 5.6,
            ringsRotZ: 0.0,
            ringsOpacity: 0.28,
            wireOpacity: 0.14,
            uScrollProgress: 0.86,
            uNoiseStrength: 0.16,
            uDistortion: 1.05,
            uFresnelIntensity: 1.15,
            duration: dAbout * 0.5,
          },
          pos.about + dAbout * 0.5,
        );

      // ATO 5 — contact: dolly-in frontal íntimo + teleobjetiva (fov 32°) + pico de Fresnel
      tl.addLabel('contact', pos.contact).to(
        rig,
        {
          camX: 0.0,
          camY: 0.1,
          camZ: 3.45,
          fov: 32,
          lookX: 0.0,
          lookY: 0.0,
          lookZ: 0.0,
          corePosX: 0.0,
          corePosY: -0.15,
          corePosZ: -0.8,
          coreRotX: 2.3,
          coreRotY: 8.4,
          coreRotZ: 0.0,
          coreScale: 1.3,
          ringsScale: 1.38,
          ringsRotX: 0.15,
          ringsRotY: 6.4,
          ringsRotZ: 0.0,
          ringsOpacity: 0.55,
          wireOpacity: 0.2,
          uScrollProgress: 1.0,
          uNoiseStrength: 0.26,
          uDistortion: 1.45,
          uFresnelIntensity: 2.0,
          duration: dContact,
        },
        'contact',
      );
      // Retorno de rota interna tratado no useEffect abaixo (desktop, mobile e reduced-motion).
    },
    [lang],
  );

  // Reposiciona exatamente na seção/card desejado ao voltar de /projects/[slug].
  // Importante: só limpa o sessionStorage quando o scroll realmente executa (compatível
  // com React Strict Mode e dynamic imports das seções abaixo da dobra).
  useEffect(() => {
    const targetId =
      sessionStorage.getItem('scroll_target') ??
      (window.location.hash.length > 1 ? window.location.hash.slice(1) : null);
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

      // Aguarda a seção (e o pin de projetos no desktop) montar antes de rolar.
      const needsPin = targetId === 'projects' && desktop && !reduced;
      if ((!targetEl || (needsPin && !projectsTrigger)) && attempts < 30) {
        rafId = requestAnimationFrame(tryScroll);
        return;
      }

      let destination: number | null = null;

      if (projectsTrigger) {
        const savedIdx = Number(sessionStorage.getItem('scroll_project_index') ?? '0');
        const total = Math.max(1, targetEl?.querySelectorAll('.spatial-card').length ?? 1);
        const clampedIdx = Number.isFinite(savedIdx)
          ? Math.min(total - 1, Math.max(0, savedIdx))
          : 0;
        const span = projectsTrigger.end - projectsTrigger.start;
        // Posiciona no ponto exato do card selecionado dentro do pin.
        const progress = total > 1 ? (clampedIdx / (total - 1)) * 0.72 : 0;
        destination = projectsTrigger.start + span * progress;
      } else if (targetEl) {
        destination = targetEl.getBoundingClientRect().top + window.scrollY;
      }

      if (destination === null) return;

      sessionStorage.removeItem('scroll_target');
      sessionStorage.removeItem('scroll_project_index');

      if (lenis) {
        lenis.scrollTo(destination, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: destination, behavior: 'auto' });
      }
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
