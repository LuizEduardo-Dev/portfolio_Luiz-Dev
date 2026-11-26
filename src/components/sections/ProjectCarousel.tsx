'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { PROJECTS } from '@/lib/projects';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useIsDesktop } from '@/lib/motion/hooks/useMediaQuery';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { CAMERA_PITCH, DISTANCE, EASE, SCROLL } from '@/lib/motion/tokens';
import { ProjectCard } from './ProjectCard';

const ORBITAL_HALO =
  'radial-gradient(circle at center, color-mix(in srgb, var(--blue-700) 26%, transparent) 0%, color-mix(in srgb, var(--blue-900) 16%, transparent) 44%, transparent 72%)';

export function ProjectCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const { lang, t } = useLanguage();
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const spatial = desktop && !reduced;

  useMotionContext(
    sectionRef,
    ({ full, mobile }) => {
      const section = sectionRef.current;
      if (!section || !full || mobile) return;

      const cards = gsap.utils.toArray<HTMLElement>('.spatial-card', section);
      const total = cards.length;
      if (total === 0) return;

      // Transição de entrada (ProfileReveal -> Projects) com leve Camera Pitch antes de o pin travar.
      gsap.fromTo(
        '.projects-stage-shell',
        {
          y: DISTANCE.lg,
          z: CAMERA_PITCH.depthZ * 0.6,
          rotateX: CAMERA_PITCH.enterRotateX * 0.65,
          scale: 0.93,
          autoAlpha: 0.15,
          transformPerspective: CAMERA_PITCH.perspective,
          transformOrigin: '50% 0%',
        },
        {
          y: 0,
          z: 0,
          rotateX: 0,
          scale: 1,
          autoAlpha: 1,
          ease: EASE.out,
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top top',
            scrub: SCROLL.scrub,
          },
        },
      );

      gsap.fromTo(
        '.orbital-backdrop',
        {
          scale: 0.85,
          rotateX: -CAMERA_PITCH.backdropTiltX * 0.5,
          autoAlpha: 0,
          transformPerspective: CAMERA_PITCH.perspective,
        },
        {
          scale: 1,
          rotateX: 0,
          autoAlpha: 1,
          ease: EASE.out,
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top 15%',
            scrub: SCROLL.scrub,
          },
        },
      );

      const setActiveCard = (activeIdx: number) => {
        cards.forEach((card, i) => {
          const active = i === activeIdx;
          card.style.pointerEvents = active ? 'auto' : 'none';
          card.style.zIndex = active ? '20' : '10';
        });
      };

      // Posição inicial no eixo Z: card 0 no foco, demais aguardando ao fundo.
      cards.forEach((card, i) => {
        if (i === 0) {
          gsap.set(card, {
            y: 0,
            z: 0,
            scale: 1,
            autoAlpha: 1,
          });
        } else {
          gsap.set(card, {
            y: 40,
            z: -280,
            scale: 0.84,
            autoAlpha: 0,
          });
        }
      });
      setActiveCard(0);

      let currentActive = 0;

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'projects-pin',
          trigger: section,
          start: 'top top',
          end: `+=${total * SCROLL.projectsPerAct}%`,
          pin: true,
          scrub: SCROLL.projectsScrub,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            // Sincroniza pointerEvents/zIndex com o card visível no centro (sem janelas mortas).
            const nextActive = Math.min(total - 1, Math.max(0, Math.round(tl.time())));
            if (nextActive !== currentActive) {
              currentActive = nextActive;
              setActiveCard(nextActive);
            }
            if (counterRef.current) {
              counterRef.current.textContent = `${String(nextActive + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            }
          },
        },
      });

      // Fundo orbital gira continuamente em sentidos opostos enquanto o card fica suspenso.
      tl.to('.orbital-ring-cw', { rotate: 140, ease: EASE.linear, duration: total - 1 }, 0);
      tl.to('.orbital-ring-ccw', { rotate: -95, ease: EASE.linear, duration: total - 1 }, 0);

      // Troca entre projetos no eixo Z (somente transform e opacity para 60 FPS).
      for (let i = 0; i < total - 1; i++) {
        const current = cards[i];
        const next = cards[i + 1];

        tl.to(
          current,
          {
            z: 220,
            y: -28,
            scale: 1.12,
            autoAlpha: 0,
            duration: 0.85,
            ease: EASE.inOut,
          },
          i,
        ).to(
          next,
          {
            z: 0,
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.85,
            ease: EASE.inOut,
          },
          i + 0.12,
        );
      }

      // Breve respiro no último card e saída em Camera Pitch 3D (eixo X + Z) para entregar a About.
      tl.to({}, { duration: 0.25 })
        .to(
          '.projects-stage-shell',
          {
            rotateX: CAMERA_PITCH.exitRotateX,
            z: CAMERA_PITCH.depthZ,
            y: -DISTANCE.lg,
            scale: 0.9,
            autoAlpha: 0.08,
            transformPerspective: CAMERA_PITCH.perspective,
            transformOrigin: '50% 85%',
            ease: EASE.inOut,
            duration: 0.45,
          },
          'projects-exit',
        )
        .to(
          '.orbital-backdrop',
          {
            rotateX: CAMERA_PITCH.backdropTiltX,
            scale: 1.25,
            autoAlpha: 0,
            transformPerspective: CAMERA_PITCH.perspective,
            ease: EASE.inOut,
            duration: 0.45,
          },
          'projects-exit',
        )
        .to(
          '.projects-chrome',
          {
            y: -DISTANCE.sm,
            autoAlpha: 0,
            ease: EASE.inOut,
            duration: 0.35,
          },
          'projects-exit',
        );
    },
    [spatial],
  );

  const totalFormatted = String(PROJECTS.length).padStart(2, '0');

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative w-full overflow-hidden bg-transparent px-6 md:px-12 ${
        spatial ? 'flex h-screen flex-col justify-between py-20' : 'py-28'
      }`}
    >
      {/* Fundo orbital giratório (referência Aether 1) */}
      <div
        aria-hidden="true"
        className="orbital-backdrop pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden will-change-transform"
      >
        <div
          className="h-[36rem] w-[36rem] rounded-full md:h-[54rem] md:w-[54rem]"
          style={{ background: ORBITAL_HALO }}
        />

        {/* Camada orbital horária */}
        <svg
          viewBox="0 0 800 800"
          className="orbital-ring-cw absolute h-[42rem] w-[42rem] text-blue-500/25 md:h-[62rem] md:w-[62rem] will-change-transform"
          fill="none"
        >
          <circle cx="400" cy="400" r="360" stroke="currentColor" strokeWidth="1" strokeDasharray="6 14" />
          <path
            d="M 400 40 A 360 360 0 0 1 760 400"
            stroke="var(--blue-300)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <path
            d="M 400 760 A 360 360 0 0 1 40 400"
            stroke="var(--blue-500)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <circle cx="400" cy="40" r="3" fill="var(--blue-300)" fillOpacity="0.6" />
          <circle cx="400" cy="760" r="3" fill="var(--blue-300)" fillOpacity="0.6" />
        </svg>

        {/* Camada orbital anti-horária */}
        <svg
          viewBox="0 0 800 800"
          className="orbital-ring-ccw absolute h-[30rem] w-[30rem] text-blue-300/20 md:h-[46rem] md:w-[46rem] will-change-transform"
          fill="none"
        >
          <circle cx="400" cy="400" r="300" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" />
          <path
            d="M 188 188 A 300 300 0 0 1 612 188"
            stroke="var(--blue-300)"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
          <line x1="400" y1="84" x2="400" y2="112" stroke="var(--blue-300)" strokeOpacity="0.45" />
          <line x1="400" y1="688" x2="400" y2="716" stroke="var(--blue-300)" strokeOpacity="0.45" />
          <line x1="84" y1="400" x2="112" y2="400" stroke="var(--blue-300)" strokeOpacity="0.45" />
          <line x1="688" y1="400" x2="716" y2="400" stroke="var(--blue-300)" strokeOpacity="0.45" />
        </svg>
      </div>

      {/* 1. Cabeçalho da seção */}
      <div className={`projects-chrome relative z-20 mx-auto w-full max-w-6xl ${spatial ? 'shrink-0 [&>div]:mb-6' : ''}`}>
        <SectionHeader
          step={t.headers.projects.step}
          subtitle={t.headers.projects.subtitle}
          title={t.headers.projects.title}
          status={t.headers.projects.status}
        />
      </div>

      {/* 2. Palco espacial (desktop) ou lista vertical limpa (mobile / reduced-motion) */}
      {spatial ? (
        <div className="projects-stage-shell relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center justify-center [perspective:1800px] [transform-style:preserve-3d] will-change-transform">
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              className="spatial-card absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <ProjectCard project={project} index={i} lang={lang} />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} lang={lang} />
          ))}
        </div>
      )}

      {/* 3. HUD inferior de progresso (desktop espacial) */}
      {spatial && (
        <div className="projects-chrome relative z-20 mx-auto mt-4 flex w-full max-w-6xl shrink-0 items-center justify-between gap-6 border-t border-line/60 pt-4 font-mono text-[11px] tracking-[0.18em] text-text-muted">
          <span className="hidden sm:inline-block">{t.projectsUi.scrollHint}</span>
          <div className="h-px flex-1 overflow-hidden bg-line/80">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-blue-300 will-change-transform"
            />
          </div>
          <span ref={counterRef} className="text-text">
            01 / {totalFormatted}
          </span>
        </div>
      )}
    </section>
  );
}
