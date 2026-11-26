'use client';

import { useRef, type ReactNode } from 'react';
import { ArrowUpRight, Cpu, Github, Linkedin, Mail, Radio, ShieldCheck, Terminal } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { Magnetic } from '@/components/animations/Magnetic';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { CAMERA_PITCH, DISTANCE, DURATION, EASE, SCROLL, STAGGER } from '@/lib/motion/tokens';

interface SocialNodeProps {
  href: string;
  icon: ReactNode;
  label: string;
  address: string;
  status: string;
}

export function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useMotionContext(containerRef, ({ full, mobile }) => {
    const container = containerRef.current;
    if (!container || !full) return;

    // Transição 3D "Camera Pitch" (About -> Contact) em sincronia com o Ato 5 do Stage 3D.
    if (!mobile) {
      gsap.fromTo(
        '.contact-stage',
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
            end: 'top 35%',
            scrub: SCROLL.scrub,
          },
        },
      );
    }

    gsap.from('.contact-reveal', {
      autoAlpha: 0,
      y: DISTANCE.md,
      duration: DURATION.base,
      ease: EASE.out,
      stagger: STAGGER.base,
      scrollTrigger: {
        trigger: container,
        start: 'top 75%',
        once: true,
      },
    });
  });

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-transparent px-6 py-28 md:px-12 lg:py-36"
    >
      <div className="contact-stage relative z-10 mx-auto my-auto w-full max-w-6xl will-change-transform">
        <SectionHeader
          step={t.headers.contact.step}
          subtitle={t.headers.contact.subtitle}
          title={t.headers.contact.title}
          status={t.headers.contact.status}
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Esquerda: status, descrição e CTA protegido do WhatsApp */}
          <div className="flex h-full flex-col justify-between lg:col-span-5">
            <div>
              <div className="contact-reveal mb-6 inline-flex items-center gap-3 rounded-full border border-line bg-surface/80 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-text-muted backdrop-blur-md">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-blue-300" />
                <span>{t.contactUi.statusBadge}</span>
              </div>

              <p className="contact-reveal mb-8 text-base leading-relaxed text-text-muted md:text-lg">
                {t.contactDesc}
              </p>
            </div>

            <div className="contact-reveal pt-2">
              <Magnetic strength={0.16} className="w-full">
                <a
                  href="/api/whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-between rounded-2xl border border-blue-500/45 bg-surface/90 p-5 text-text backdrop-blur-xl transition-colors duration-300 hover:border-blue-300 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-900/50 text-blue-300 transition-colors group-hover:bg-blue-500 group-hover:text-text">
                      <Terminal aria-hidden="true" size={20} />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-text-muted uppercase">
                        {t.contactUi.directLabel}
                      </span>
                      <span className="mt-0.5 text-lg font-medium tracking-tight text-text transition-colors group-hover:text-blue-300 md:text-xl">
                        {t.btnWhatsapp}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    size={20}
                    className="text-blue-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </Magnetic>
              <p className="mt-2.5 font-mono text-[11px] text-text-muted/80">
                * {t.contactUi.encryptedNote}
              </p>
            </div>
          </div>

          {/* Direita: canais diretos */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="contact-reveal flex items-center justify-between border-b border-line/70 pb-3 font-mono text-[11px] tracking-[0.18em] text-text-muted uppercase">
              <span className="flex items-center gap-2">
                <Radio aria-hidden="true" size={14} className="text-blue-300" />
                {t.contactUi.channelsLabel}
              </span>
              <span>{t.contactUi.protocol}</span>
            </div>

            <SocialNode
              href="mailto:luizeduardo252017@gmail.com"
              icon={<Mail aria-hidden="true" size={20} />}
              label={t.btnEmail}
              address="luizeduardo252017@gmail.com"
              status="SMTP // TLS"
            />
            <SocialNode
              href="https://linkedin.com/in/luiz-eduardo01"
              icon={<Linkedin aria-hidden="true" size={20} />}
              label="LinkedIn"
              address="/in/luiz-eduardo01"
              status="PROFILE"
            />
            <SocialNode
              href="https://github.com/LuizEduardo-Dev"
              icon={<Github aria-hidden="true" size={20} />}
              label="GitHub"
              address="/LuizEduardo-Dev"
              status="REPOS"
            />

            <div className="contact-reveal mt-2 flex items-center justify-between rounded-xl border border-line/70 bg-surface/65 px-4 py-3 font-mono text-[11px] text-text-muted backdrop-blur-md">
              <span className="flex items-center gap-2">
                <ShieldCheck aria-hidden="true" size={15} className="text-blue-300" />
                {t.contactUi.integrity}
              </span>
              <span>2026 // EDSystems</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer industrial */}
      <footer className="relative z-10 mx-auto mt-20 flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-line/70 pt-8 font-mono text-[11px] tracking-[0.14em] text-text-muted md:flex-row">
        <div className="flex items-center gap-2">
          <Cpu aria-hidden="true" size={14} className="text-blue-300" />
          <span>{t.contactUi.footerRole}</span>
        </div>
        <span>{t.contactUi.footerBuilt}</span>
        <span className="text-blue-300">{t.contactUi.footerStatus}</span>
      </footer>
    </section>
  );
}

function SocialNode({ href, icon, label, address, status }: SocialNodeProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="contact-reveal group flex items-center justify-between rounded-2xl border border-line bg-surface/75 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-blue-500/45 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2 text-text-muted transition-colors group-hover:border-blue-500/40 group-hover:text-blue-300">
          {icon}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <span className="text-lg font-medium tracking-tight text-text transition-colors group-hover:text-blue-300 md:text-xl">
              {label}
            </span>
            <span className="rounded-full border border-line bg-surface-2 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-text-muted">
              {status}
            </span>
          </div>
          <span className="mt-0.5 font-mono text-xs text-text-muted">{address}</span>
        </div>
      </div>

      <ArrowUpRight
        aria-hidden="true"
        size={18}
        className="text-text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300"
      />
    </a>
  );
}
