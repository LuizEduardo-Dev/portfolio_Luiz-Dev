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
import { formatIndex } from '@/lib/utils/format';
import { ProjectCard } from './ProjectCard';
import { OrbitalBackdrop } from './projects/OrbitalBackdrop';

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

      // Transição de entrada (ProfileReveal -> Projects) com leve Camera Pitch.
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
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'top top', scrub: SCROLL.scrub },
        },
      );

      gsap.fromTo(
        '.orbital-backdrop',
        { scale: 0.85, rotateX: -CAMERA_PITCH.backdropTiltX * 0.5, autoAlpha: 0, transformPerspective: CAMERA_PITCH.perspective },
        {
          scale: 1,
          rotateX: 0,
          autoAlpha: 1,
          ease: EASE.out,
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 15%', scrub: SCROLL.scrub },
        },
      );

      const setActiveCard = (activeIdx: number) => {
        cards.forEach((card, i) => {
          const active = i === activeIdx;
          card.style.pointerEvents = active ? 'auto' : 'none';
          card.style.zIndex = active ? '20' : '10';
        });
      };

      cards.forEach((card, i) => {
        gsap.set(
          card,
          i === 0
            ? { y: 0, z: 0, scale: 1, autoAlpha: 1 }
            : { y: 40, z: -280, scale: 0.84, autoAlpha: 0 },
        );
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
            const nextActive = Math.min(total - 1, Math.max(0, Math.round(tl.time())));
            if (nextActive !== currentActive) {
              currentActive = nextActive;
              setActiveCard(nextActive);
            }
            if (counterRef.current) {
              counterRef.current.textContent = `${formatIndex(nextActive + 1)} / ${formatIndex(total)}`;
            }
          },
        },
      });

      tl.to('.orbital-ring-cw', { rotate: 140, ease: EASE.linear, duration: total - 1 }, 0);
      tl.to('.orbital-ring-ccw', { rotate: -95, ease: EASE.linear, duration: total - 1 }, 0);

      for (let i = 0; i < total - 1; i++) {
        tl.to(
          cards[i],
          { z: 220, y: -28, scale: 1.12, autoAlpha: 0, duration: 0.85, ease: EASE.inOut },
          i,
        ).to(
          cards[i + 1],
          { z: 0, y: 0, scale: 1, autoAlpha: 1, duration: 0.85, ease: EASE.inOut },
          i + 0.12,
        );
      }

      // Saída em Camera Pitch 3D (eixo X + Z) para entregar a About.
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
        .to('.projects-chrome', { y: -DISTANCE.sm, autoAlpha: 0, ease: EASE.inOut, duration: 0.35 }, 'projects-exit');
    },
    [spatial],
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative w-full overflow-hidden bg-transparent px-6 md:px-12 ${
        spatial ? 'flex h-screen flex-col justify-between py-20' : 'py-28'
      }`}
    >
      <OrbitalBackdrop />

      <div className={`projects-chrome relative z-20 mx-auto w-full max-w-6xl ${spatial ? 'shrink-0 [&>div]:mb-6' : ''}`}>
        <SectionHeader
          step={t.headers.projects.step}
          subtitle={t.headers.projects.subtitle}
          title={t.headers.projects.title}
          status={t.headers.projects.status}
        />
      </div>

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
            {`01 / ${formatIndex(PROJECTS.length)}`}
          </span>
        </div>
      )}
    </section>
  );
}
