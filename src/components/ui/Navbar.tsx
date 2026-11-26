'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { gsap } from '@/lib/gsap';
import { Magnetic } from '@/components/animations/Magnetic';
import { useLanguage } from '@/context/LanguageContext';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { DISTANCE, DURATION, EASE, STAGGER } from '@/lib/motion/tokens';

type NavKey = 'projects' | 'about' | 'contact';

const NAV_ITEMS: ReadonlyArray<{ key: NavKey; index: string }> = [
  { key: 'projects', index: '01' },
  { key: 'about', index: '02' },
  { key: 'contact', index: '03' },
];

const SCROLL_THRESHOLD = 32;

export function Navbar() {
  const { lang, t, toggleLang } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const reduced = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<NavKey | null>(null);

  const scopeRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const pendingScrollRef = useRef<NavKey | null>(null);
  const hasInteractedRef = useRef(false);

  const scrollToTarget = useCallback(
    (target: NavKey | 'top') => {
      if (target === 'top') {
        if (lenis && !reduced) {
          lenis.scrollTo(0, { duration: DURATION.hero });
        } else {
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        }
        return;
      }

      const selector = `#${target}`;
      if (lenis && !reduced) {
        lenis.scrollTo(selector, {
          offset: 0,
          duration: DURATION.hero,
          easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
        });
      } else {
        document.querySelector(selector)?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
        });
      }
    },
    [lenis, reduced],
  );

  // Detecta scroll para dar contraste sutil à topbar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Detecta seção ativa na Home via IntersectionObserver.
  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(null);
      return;
    }

    const elements = NAV_ITEMS.map(({ key }) => document.getElementById(key)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavKey);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Fecha o menu com Escape e devolve foco ao botão.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Animação de abertura/fechamento do painel com GSAP e suporte a reduced-motion.
  useMotionContext(
    scopeRef,
    ({ full }) => {
      const backdrop = backdropRef.current;
      const panel = panelRef.current;
      if (!backdrop || !panel) return;

      const items = panel.querySelectorAll('.nav-panel-item');

      if (!hasInteractedRef.current && !isOpen) {
        gsap.set([backdrop, panel], { autoAlpha: 0, pointerEvents: 'none' });
        return;
      }

      if (!full) {
        gsap.set(backdrop, {
          autoAlpha: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        });
        gsap.set(panel, {
          autoAlpha: isOpen ? 1 : 0,
          y: 0,
          scale: 1,
          pointerEvents: isOpen ? 'auto' : 'none',
        });
        gsap.set(items, { autoAlpha: isOpen ? 1 : 0, y: 0 });
        if (!isOpen && pendingScrollRef.current) {
          const target = pendingScrollRef.current;
          pendingScrollRef.current = null;
          scrollToTarget(target);
        }
        return;
      }

      const tl = gsap.timeline();

      if (isOpen) {
        tl.set([backdrop, panel], { pointerEvents: 'auto' })
          .to(backdrop, { autoAlpha: 1, duration: DURATION.fast, ease: EASE.out }, 0)
          .fromTo(
            panel,
            { autoAlpha: 0, y: -DISTANCE.sm, scale: 0.98 },
            { autoAlpha: 1, y: 0, scale: 1, duration: DURATION.base, ease: EASE.out },
            0,
          )
          .fromTo(
            items,
            { autoAlpha: 0, y: DISTANCE.sm },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION.base,
              ease: EASE.out,
              stagger: STAGGER.tight,
            },
            0.08,
          );
      } else {
        tl.to(
          items,
          { autoAlpha: 0, y: -DISTANCE.sm / 2, duration: DURATION.instant, ease: EASE.inOut },
          0,
        )
          .to(
            panel,
            {
              autoAlpha: 0,
              y: -DISTANCE.sm,
              scale: 0.98,
              duration: DURATION.fast,
              ease: EASE.inOut,
            },
            0.04,
          )
          .to(backdrop, { autoAlpha: 0, duration: DURATION.fast, ease: EASE.inOut }, 0.04)
          .set([backdrop, panel], { pointerEvents: 'none' })
          .add(() => {
            if (pendingScrollRef.current) {
              const target = pendingScrollRef.current;
              pendingScrollRef.current = null;
              scrollToTarget(target);
            }
          });
      }
    },
    [isOpen, scrollToTarget],
  );

  const handleToggle = () => {
    hasInteractedRef.current = true;
    setIsOpen((prev) => !prev);
  };

  const handleClose = () => {
    hasInteractedRef.current = true;
    setIsOpen(false);
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault();
      if (isOpen) {
        hasInteractedRef.current = true;
        setIsOpen(false);
      }
      scrollToTarget('top');
    } else if (isOpen) {
      hasInteractedRef.current = true;
      setIsOpen(false);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, key: NavKey) => {
    e.preventDefault();
    hasInteractedRef.current = true;

    if (pathname === '/') {
      pendingScrollRef.current = key;
      setIsOpen(false);
    } else {
      sessionStorage.setItem('scroll_target', key);
      setIsOpen(false);
      router.push('/', { scroll: false });
    }
  };

  return (
    <div ref={scopeRef}>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled && !isOpen
            ? 'border-b border-line/60 bg-bg/75 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
          <Magnetic strength={0.2}>
            <Link
              href="/"
              onClick={handleBrandClick}
              aria-label={t.navUi.homeAria}
              className="group inline-flex items-baseline gap-1 text-base font-medium tracking-tight text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
            >
              <span>LUIZ</span>
              <span className="font-mono text-xs tracking-widest text-blue-300 transition-colors group-hover:text-text">
                .DEV
              </span>
            </Link>
          </Magnetic>

          <div className="flex items-center gap-3">
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t.navUi.langAria}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line/80 bg-surface/65 px-3.5 font-mono text-[11px] tracking-[0.18em] text-text-muted backdrop-blur-xl transition-colors hover:border-blue-500/50 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 cursor-pointer"
              >
                <span className={lang === 'pt' ? 'text-text' : 'text-text-muted/60'}>PT</span>
                <span className="text-line">/</span>
                <span className={lang === 'en' ? 'text-text' : 'text-text-muted/60'}>EN</span>
              </button>
            </Magnetic>

            <Magnetic strength={0.22} innerParallax>
              <button
                ref={toggleBtnRef}
                type="button"
                onClick={handleToggle}
                aria-expanded={isOpen}
                aria-controls="site-nav-panel"
                aria-label={isOpen ? t.navUi.closeAria : t.navUi.openAria}
                className="inline-flex h-10 items-center gap-3 rounded-full border border-line bg-surface/80 pl-4 pr-3.5 font-mono text-[11px] tracking-[0.2em] text-text backdrop-blur-xl transition-colors hover:border-blue-500/60 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 cursor-pointer"
              >
                <span>{isOpen ? t.navUi.close : t.navUi.menu}</span>
                <span
                  aria-hidden="true"
                  className="grid grid-cols-2 gap-[3px]"
                >
                  <span
                    className={`h-1 w-1 rounded-full transition-colors ${
                      isOpen ? 'bg-blue-300' : 'bg-text'
                    }`}
                  />
                  <span
                    className={`h-1 w-1 rounded-full transition-colors ${
                      isOpen ? 'bg-text-muted/40' : 'bg-blue-300'
                    }`}
                  />
                  <span
                    className={`h-1 w-1 rounded-full transition-colors ${
                      isOpen ? 'bg-text-muted/40' : 'bg-blue-300'
                    }`}
                  />
                  <span
                    className={`h-1 w-1 rounded-full transition-colors ${
                      isOpen ? 'bg-blue-300' : 'bg-text'
                    }`}
                  />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Backdrop para fechamento ao clicar fora */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={handleClose}
        className="pointer-events-none fixed inset-0 z-40 bg-bg/70 opacity-0 backdrop-blur-sm"
      />

      {/* Painel de navegação */}
      <nav
        id="site-nav-panel"
        ref={panelRef}
        aria-label={t.navUi.index}
        aria-hidden={!isOpen}
        className="pointer-events-none fixed right-6 top-20 z-50 w-[calc(100vw-3rem)] max-w-md rounded-2xl border border-line bg-surface/95 p-6 opacity-0 shadow-2xl backdrop-blur-2xl lg:right-12"
      >
        <div className="nav-panel-item mb-6 flex items-center justify-between border-b border-line/80 pb-4 font-mono text-[11px] tracking-[0.2em] text-text-muted">
          <span>00 // {t.navUi.index}</span>
          <span className="inline-flex items-center gap-2 text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            2026
          </span>
        </div>

        <ul className="space-y-1">
          {NAV_ITEMS.map(({ key, index }) => {
            const isActive = activeSection === key;
            return (
              <li key={key} className="nav-panel-item">
                <a
                  href={`/#${key}`}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={(e) => handleNavClick(e, key)}
                  className="group flex items-center justify-between rounded-xl px-3 py-3.5 transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-blue-500"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-blue-300">{index}</span>
                    <span
                      className={`text-2xl font-medium tracking-tight transition-colors md:text-3xl ${
                        isActive ? 'text-text' : 'text-text/80 group-hover:text-text'
                      }`}
                    >
                      {t.nav[key]}
                    </span>
                  </span>
                  <span className="flex items-center gap-2">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-blue-500"
                      />
                    )}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 text-text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300"
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="nav-panel-item mt-6 flex items-center justify-between border-t border-line/80 pt-4 font-mono text-[11px] text-text-muted">
          <span>{t.systemOnline}</span>
          <span className="uppercase">{lang}</span>
        </div>
      </nav>
    </div>
  );
}
