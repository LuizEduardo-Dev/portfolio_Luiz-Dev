'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Cpu, Github, Layers, ShieldCheck } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { Magnetic } from '@/components/animations/Magnetic';
import { SplitReveal } from '@/components/animations/SplitReveal';
import { TransitionLink } from '@/components/animations/TransitionLink';
import { useLanguage } from '@/context/LanguageContext';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { DISTANCE, DURATION, EASE, STAGGER } from '@/lib/motion/tokens';
import { saveScrollTarget } from '@/lib/utils/scrollNavigation';
import type { Project } from '@/types/project';
import { CaseStudyGrid } from './projects/CaseStudyGrid';

interface CaseStudyViewProps {
  project: Project;
}

const SECTION_HALO =
  'radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--blue-700) 32%, transparent) 0%, transparent 65%)';

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const { lang, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const cs = project.caseStudy;

  useMotionContext(containerRef, ({ full }) => {
    const container = containerRef.current;
    if (!container || !full) return;

    gsap.from('.cs-hero-item', {
      autoAlpha: 0,
      y: DISTANCE.md,
      duration: DURATION.base,
      ease: EASE.out,
      stagger: STAGGER.base,
    });

    gsap.utils.toArray<HTMLElement>('.cs-section', container).forEach((block) => {
      gsap.from(block, {
        autoAlpha: 0,
        y: DISTANCE.md,
        duration: DURATION.base,
        ease: EASE.out,
        scrollTrigger: { trigger: block, start: 'top 85%', once: true },
      });
    });
  });

  if (!cs) return null;

  return (
    <div ref={containerRef} className="relative min-h-screen w-full bg-bg pb-28 pt-28 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem]"
        style={{ background: SECTION_HALO }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12">
        <div className="cs-hero-item mb-10">
          <Magnetic strength={0.18}>
            <TransitionLink
              href="/"
              scroll={false}
              onClick={() => saveScrollTarget('projects')}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-2 font-mono text-xs tracking-[0.16em] text-text-muted uppercase transition-colors hover:border-blue-500/50 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
            >
              <ArrowLeft aria-hidden="true" size={14} />
              <span>{t.caseStudyUi.back}</span>
            </TransitionLink>
          </Magnetic>
        </div>

        <header className="border-b border-line/70 pb-12">
          <div className="cs-hero-item mb-4 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.22em] text-blue-300 uppercase">
            <span>{t.caseStudyUi.tag}</span>
            <span className="text-line">/</span>
            <span className="text-text-muted">{project.category[lang]}</span>
          </div>

          <SplitReveal
            as="h1"
            text={project.title}
            onScroll={false}
            className="text-4xl font-medium tracking-tight text-text sm:text-6xl md:text-7xl"
          />

          <p className="cs-hero-item mt-6 max-w-3xl text-lg leading-relaxed text-text-muted md:text-xl">
            {project.summary[lang]}
          </p>

          <div className="cs-hero-item mt-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <Magnetic strength={0.2}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-blue-500 px-5 text-sm font-medium text-text transition-colors hover:bg-blue-300 hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                  >
                    <span>{t.caseStudyUi.visitLive}</span>
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </Magnetic>
              )}

              {project.repoUrl && (
                <Magnetic strength={0.2}>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface-2 px-5 font-mono text-xs tracking-[0.14em] text-text uppercase transition-colors hover:border-blue-500/60 hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                  >
                    <Github aria-hidden="true" size={15} />
                    <span>{t.caseStudyUi.viewCode}</span>
                  </a>
                </Magnetic>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-text"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </header>

        <dl className="cs-hero-item mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cs.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-line bg-surface/75 p-5 font-mono"
            >
              <dt className="text-[10px] tracking-[0.2em] text-text-muted uppercase">
                {metric.label}
              </dt>
              <dd className="mt-2 text-sm font-medium text-text md:text-base">
                {metric.value[lang]}
              </dd>
            </div>
          ))}
        </dl>

        {project.coverImage && (
          <div className="cs-section relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-line bg-surface">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 94vw, 1152px"
              className="object-cover"
            />
          </div>
        )}

        <section className="cs-section mt-20">
          <span className="font-mono text-xs tracking-[0.22em] text-blue-300 uppercase">
            {t.caseStudyUi.overviewLabel}
          </span>
          <h2 className="mt-2 text-3xl font-medium tracking-tight text-text md:text-4xl">
            {t.caseStudyUi.overviewTitle}
          </h2>
          <p className="mt-6 max-w-4xl rounded-2xl border border-line bg-surface/60 p-6 text-base leading-relaxed text-text-muted md:p-8 md:text-lg">
            {cs.overview[lang]}
          </p>
        </section>

        <CaseStudyGrid
          icon={<Layers aria-hidden="true" size={14} />}
          label={t.caseStudyUi.architectureLabel}
          title={t.caseStudyUi.architectureTitle}
          items={cs.architecture}
          lang={lang}
        />
        <CaseStudyGrid
          icon={<Cpu aria-hidden="true" size={14} />}
          label={t.caseStudyUi.challengesLabel}
          title={t.caseStudyUi.challengesTitle}
          items={cs.challenges}
          lang={lang}
        />
        <CaseStudyGrid
          icon={<ShieldCheck aria-hidden="true" size={14} />}
          label={t.caseStudyUi.decisionsLabel}
          title={t.caseStudyUi.decisionsTitle}
          items={cs.decisions}
          lang={lang}
        />
      </div>
    </div>
  );
}
