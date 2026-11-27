'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLenis } from 'lenis/react';
import { gsap } from '@/lib/gsap';
import { Magnetic } from '@/components/animations/Magnetic';
import { useLanguage } from '@/context/LanguageContext';
import { useMotionContext } from '@/lib/motion/hooks/useMotionContext';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { DISTANCE, DURATION, EASE, STAGGER } from '@/lib/motion/tokens';
import { saveScrollTarget, scrollToPosition } from '@/lib/utils/scrollNavigation';
import { NAV_ITEMS, NavPanel, type NavKey } from './NavPanel';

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
      scrollToPosition(lenis, target === 'top' ? 0 : `#${target}`, reduced);
    },
    [lenis, reduced],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
          if (entry.isIntersecting) setActiveSection(entry.target.id as NavKey);
        }
      },
      { rootMargin: '-40% 0px -45% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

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
        gsap.set(backdrop, { autoAlpha: isOpen ? 1 : 0, pointerEvents: isOpen ? 'auto' : 'none' });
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
            { autoAlpha: 1, y: 0, duration: DURATION.base, ease: EASE.out, stagger: STAGGER.tight },
            0.08,
          );
      } else {
        tl.to(items, { autoAlpha: 0, y: -DISTANCE.sm / 2, duration: DURATION.instant, ease: EASE.inOut }, 0)
          .to(
            panel,
            { autoAlpha: 0, y: -DISTANCE.sm, scale: 0.98, duration: DURATION.fast, ease: EASE.inOut },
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
      saveScrollTarget(key);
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
                <span aria-hidden="true" className="grid grid-cols-2 gap-[3px]">
                  <span className={`h-1 w-1 rounded-full transition-colors ${isOpen ? 'bg-blue-300' : 'bg-text'}`} />
                  <span className={`h-1 w-1 rounded-full transition-colors ${isOpen ? 'bg-text-muted/40' : 'bg-blue-300'}`} />
                  <span className={`h-1 w-1 rounded-full transition-colors ${isOpen ? 'bg-text-muted/40' : 'bg-blue-300'}`} />
                  <span className={`h-1 w-1 rounded-full transition-colors ${isOpen ? 'bg-blue-300' : 'bg-text'}`} />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <NavPanel
        isOpen={isOpen}
        lang={lang}
        activeSection={activeSection}
        indexLabel={t.navUi.index}
        systemOnline={t.systemOnline}
        navLabels={t.nav}
        backdropRef={backdropRef}
        panelRef={panelRef}
        onClose={handleClose}
        onNavClick={handleNavClick}
      />
    </div>
  );
}
