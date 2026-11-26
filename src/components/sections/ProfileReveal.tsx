'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useLanguage } from '@/context/LanguageContext';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { DISTANCE, EASE, SCROLL, STAGGER } from '@/lib/motion/tokens';

const HALO_GRADIENT =
  'radial-gradient(circle at center, color-mix(in srgb, var(--blue-700) 42%, transparent) 0%, color-mix(in srgb, var(--blue-900) 28%, transparent) 42%, transparent 72%)';

const CLIP_CLOSED = 'inset(38% 38% 38% 38% round 999px)';
const CLIP_OPEN = 'inset(0% 0% 0% 0% round 32px)';

export function ProfileReveal() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useMotionContext(sectionRef, ({ full, mobile }) => {
    const section = sectionRef.current;
    if (!section || !full) return; // reduced-motion: composição final já visível

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: mobile ? 'top 80%' : 'top top',
        end: mobile ? 'center center' : SCROLL.profilePin,
        pin: !mobile,
        scrub: SCROLL.scrub,
      },
    });

    // 1. Halo e anéis concêntricos se expandem a partir do centro (referência Aether 1).
    tl.fromTo(
      '.profile-halo',
      { scale: 0.35, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, ease: EASE.out, duration: 0.6 },
      0,
    )
      .fromTo(
        '.profile-ring',
        { scale: 0.3, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          ease: EASE.out,
          stagger: STAGGER.base,
          duration: 0.7,
        },
        0.04,
      )
      // 2. Foto emerge do fundo/centro abrindo o clip-path com contra-zoom na imagem.
      .fromTo(
        '.profile-frame',
        { scale: 0.48, autoAlpha: 0, clipPath: CLIP_CLOSED },
        {
          scale: 1,
          autoAlpha: 1,
          clipPath: CLIP_OPEN,
          ease: EASE.expo,
          duration: 0.75,
        },
        0.1,
      )
      .fromTo(
        '.profile-photo',
        { scale: 1.22 },
        { scale: 1, ease: EASE.out, duration: 0.75 },
        0.1,
      )
      // 3. Tipografia e telemetria lateral entram quando a foto se firma no centro.
      .fromTo(
        '.profile-copy',
        { y: DISTANCE.md, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          ease: EASE.out,
          stagger: STAGGER.tight,
          duration: 0.45,
        },
        0.48,
      )
      .fromTo(
        '.profile-meta',
        { y: DISTANCE.sm, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          ease: EASE.out,
          stagger: STAGGER.tight,
          duration: 0.4,
        },
        0.58,
      );

    // 4. Desktop: breve respiro de leitura e saída suave em profundidade para entregar a Projects.
    if (!mobile) {
      tl.to({}, { duration: 0.22 })
        .to(
          ['.profile-frame', '.profile-copy', '.profile-meta'],
          {
            y: -DISTANCE.md,
            scale: 0.92,
            autoAlpha: 0,
            ease: EASE.inOut,
            duration: 0.35,
          },
          'exit',
        )
        .to(
          ['.profile-ring', '.profile-halo'],
          {
            scale: 1.18,
            autoAlpha: 0,
            ease: EASE.inOut,
            duration: 0.35,
          },
          'exit',
        );
    }
  });

  return (
    <section
      id="profile"
      ref={sectionRef}
      aria-label="Luiz Eduardo"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-transparent px-6 py-24"
    >
      {/* Halo radial e anéis concêntricos de ressonância */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="profile-halo h-[28rem] w-[28rem] rounded-full sm:h-[36rem] sm:w-[36rem] md:h-[46rem] md:w-[46rem] will-change-transform"
          style={{ background: HALO_GRADIENT }}
        />
        <div className="profile-ring absolute h-72 w-72 rounded-full border border-blue-300/20 sm:h-96 sm:w-96 md:h-[28rem] md:w-[28rem] will-change-transform" />
        <div className="profile-ring absolute h-[25rem] w-[25rem] rounded-full border border-blue-500/15 sm:h-[33rem] sm:w-[33rem] md:h-[40rem] md:w-[40rem] will-change-transform" />
        <div className="profile-ring absolute h-[34rem] w-[34rem] rounded-full border border-line/60 sm:h-[44rem] sm:w-[44rem] md:h-[54rem] md:w-[54rem] will-change-transform" />
      </div>

      {/* Telemetria lateral (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto hidden max-w-7xl -translate-y-1/2 items-center justify-between px-12 font-mono text-[11px] tracking-[0.22em] text-text-muted lg:flex"
      >
        <span className="profile-meta">{t.profile.role}</span>
        <span className="profile-meta">{t.profile.location}</span>
      </div>

      {/* Centro: tag + moldura emergente + nome */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="profile-copy mb-6 font-mono text-[11px] tracking-[0.28em] text-blue-300 uppercase">
          {t.profile.tag}
        </span>

        <div className="profile-frame relative h-72 w-56 overflow-hidden rounded-[32px] border border-blue-300/25 bg-surface shadow-[0_32px_90px_rgba(5,7,11,0.9)] sm:h-80 sm:w-64 md:h-[26rem] md:w-[20rem] will-change-transform">
          <Image
            src="/profilePicture.jpg"
            alt="Luiz Eduardo"
            fill
            sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, 320px"
            className="profile-photo object-cover will-change-transform"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg/75 via-transparent to-blue-900/20"
          />
        </div>

        <h2 className="profile-copy mt-8 text-4xl font-medium tracking-tight text-text sm:text-6xl md:text-7xl">
          Luiz Eduardo
        </h2>

        <p className="profile-copy mt-3 font-mono text-xs tracking-[0.2em] text-text-muted uppercase sm:text-sm">
          {t.heroSubtitle}
        </p>
      </div>
    </section>
  );
}
