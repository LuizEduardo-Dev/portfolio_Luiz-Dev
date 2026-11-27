'use client';

import { useRef } from 'react';
import { Cpu, Database, Layers, ShieldCheck } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { CAMERA_PITCH, DISTANCE, DURATION, EASE, SCROLL, STAGGER } from '@/lib/motion/tokens';
import type { TraceItemData } from '@/types/project';
import { SystemTraceItem } from './SystemTraceItem';

const METRIC_ICONS = [Cpu, Database, Layers, ShieldCheck] as const;

export function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useMotionContext(containerRef, ({ full, mobile }) => {
    const container = containerRef.current;
    if (!container || !full) return; // reduced-motion: estado final estático

    // Transição 3D "Camera Pitch" na entrada (Projects -> About): emerge inclinado e crava em 0°.
    if (!mobile) {
      gsap.fromTo(
        '.about-stage',
        {
          y: DISTANCE.lg,
          z: CAMERA_PITCH.depthZ,
          rotateX: CAMERA_PITCH.enterRotateX,
          scale: 0.92,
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
            trigger: container,
            start: 'top bottom',
            end: 'top 30%',
            scrub: SCROLL.scrub,
          },
        },
      );
    }

    gsap.from('.telemetry-panel', {
      autoAlpha: 0,
      y: DISTANCE.md,
      duration: DURATION.slow,
      ease: EASE.out,
      scrollTrigger: {
        trigger: '.telemetry-panel',
        start: 'top 85%',
        once: true,
      },
    });

    gsap.from('.system-trace-item', {
      autoAlpha: 0,
      y: DISTANCE.md,
      duration: DURATION.base,
      ease: EASE.out,
      stagger: STAGGER.base,
      scrollTrigger: {
        trigger: '.about-timeline',
        start: 'top 80%',
        once: true,
      },
    });

    gsap.fromTo(
      '.about-timeline-progress',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: EASE.linear,
        scrollTrigger: {
          trigger: '.about-timeline',
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: SCROLL.scrub,
        },
      },
    );
  });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-transparent px-6 py-28 md:px-12 lg:py-36"
    >
      {/* Brilho atmosférico sutil no topo para dar continuidade saindo de Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-linear-to-b from-blue-900/20 via-transparent to-transparent"
      />

      <div className="about-stage relative z-10 mx-auto max-w-6xl will-change-transform">
        <SectionHeader
          step={t.headers.about.step}
          subtitle={t.headers.about.subtitle}
          title={t.headers.about.title}
          status={t.headers.about.status}
        />

        {/* Painel de diagnóstico / telemetria */}
        <div className="telemetry-panel mb-20 rounded-2xl border border-line bg-surface/80 p-6 md:p-8">
          <dl className="grid grid-cols-1 gap-6 font-mono sm:grid-cols-2 lg:grid-cols-4">
            {t.aboutMetrics.map((metric, idx) => {
              const Icon = METRIC_ICONS[idx] ?? Cpu;
              return (
                <div
                  key={metric.label}
                  className="flex flex-col border-b border-line/60 pb-5 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0 lg:border-r lg:pr-6 lg:last:border-r-0 lg:last:pr-0"
                >
                  <dt className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.2em] text-text-muted uppercase">
                    <Icon aria-hidden="true" size={14} className="text-blue-300" />
                    {metric.label}
                  </dt>
                  <dd className="text-2xl font-semibold tracking-tight text-text md:text-3xl">
                    {metric.value}
                  </dd>
                  <dd className="mt-1 text-xs text-text-muted">{metric.detail}</dd>
                </div>
              );
            })}
          </dl>

          <div className="mt-8 border-t border-line/70 pt-6">
            <p className="max-w-4xl text-base leading-relaxed text-text-muted md:text-lg">
              {t.aboutBio}
            </p>
          </div>
        </div>

        {/* Timeline de evolução com barra de progresso no scroll */}
        <div className="about-timeline relative space-y-6 md:pl-2">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-0 top-8 hidden w-px bg-line/70 md:block"
          >
            <div className="about-timeline-progress h-full w-full origin-top bg-blue-500 will-change-transform" />
          </div>

          {t.timeline.map((item: TraceItemData, index: number) => (
            <SystemTraceItem
              key={item.year}
              item={item}
              index={index}
              activeLabel={t.aboutLog.active}
              executedLabel={t.aboutLog.executed}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
