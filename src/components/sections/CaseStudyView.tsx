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
import type { CaseStudyItem, Project } from '@/types/project';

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

    const blocks = gsap.utils.toArray<HTMLElement>('.cs-section', container);
    blocks.forEach((block) => {
      gsap.from(block, {
        autoAlpha: 0,
        y: DISTANCE.md,
        duration: DURATION.base,
        ease: EASE.out,
        scrollTrigger: {
          trigger: block,
          start: 'top 85%',
          once: true,
        },
      });
    });
  });

  if (!cs) return null;

  const renderCards = (items: readonly CaseStudyItem[]) => (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {items.map((item, idx) => (
        <article
          key={item.title.pt}
          className="flex flex-col justify-between rounded-2xl border border-line bg-surface/80 p-6 transition-colors hover:border-blue-500/40"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-blue-300">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 text-xl font-medium tracking-tight text-text">
              {item.title[lang]}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-base">
              {item.detail[lang]}
            </p>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <div ref={containerRef} className="relative min-h-screen w-full bg-bg pb-28 pt-28 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem]"
        style={{ background: SECTION_HALO }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12">
        {/* Navegação de retorno */}
        <div className="cs-hero-item mb-10">
          <Magnetic strength={0.18}>
            <TransitionLink
              href="/"
              scroll={false}
              onClick={() => sessionStorage.setItem('scroll_target', 'projects')}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-2 font-mono text-xs tracking-[0.16em] text-text-muted uppercase transition-colors hover:border-blue-500/50 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
            >
              <ArrowLeft aria-hidden="true" size={14} />
              <span>{t.caseStudyUi.back}</span>
            </TransitionLink>
          </Magnetic>
        </div>

        {/* Hero do Case Study */}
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

          {/* Ações & Metadados */}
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

        {/* Métricas de Engenharia */}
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

        {/* Preview Visual (imagem oficial ou mockup limpo) */}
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

        {/* 01. Objetivo & Contexto */}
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

        {/* 02. Arquitetura */}
        <section className="cs-section mt-20">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-blue-300 uppercase">
            <Layers aria-hidden="true" size={14} />
            <span>{t.caseStudyUi.architectureLabel}</span>
          </div>
          <h2 className="mb-8 text-3xl font-medium tracking-tight text-text md:text-4xl">
            {t.caseStudyUi.architectureTitle}
          </h2>
          {renderCards(cs.architecture)}
        </section>

        {/* 03. Desafios Técnicos */}
        <section className="cs-section mt-20">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-blue-300 uppercase">
            <Cpu aria-hidden="true" size={14} />
            <span>{t.caseStudyUi.challengesLabel}</span>
          </div>
          <h2 className="mb-8 text-3xl font-medium tracking-tight text-text md:text-4xl">
            {t.caseStudyUi.challengesTitle}
          </h2>
          {renderCards(cs.challenges)}
        </section>

        {/* 04. Decisões de Engenharia */}
        <section className="cs-section mt-20">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-blue-300 uppercase">
            <ShieldCheck aria-hidden="true" size={14} />
            <span>{t.caseStudyUi.decisionsLabel}</span>
          </div>
          <h2 className="mb-8 text-3xl font-medium tracking-tight text-text md:text-4xl">
            {t.caseStudyUi.decisionsTitle}
          </h2>
          {renderCards(cs.decisions)}
        </section>
      </div>
    </div>
  );
}
