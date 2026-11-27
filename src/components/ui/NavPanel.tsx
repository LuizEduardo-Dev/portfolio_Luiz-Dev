import type { MouseEvent, RefObject } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '@/types/project';

export type NavKey = 'projects' | 'about' | 'contact';

export const NAV_ITEMS: ReadonlyArray<{ key: NavKey; index: string }> = [
  { key: 'projects', index: '01' },
  { key: 'about', index: '02' },
  { key: 'contact', index: '03' },
];

interface NavPanelProps {
  isOpen: boolean;
  lang: Language;
  activeSection: NavKey | null;
  indexLabel: string;
  systemOnline: string;
  navLabels: Record<NavKey, string>;
  backdropRef: RefObject<HTMLDivElement | null>;
  panelRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  onNavClick: (e: MouseEvent<HTMLAnchorElement>, key: NavKey) => void;
}

export function NavPanel({
  isOpen,
  lang,
  activeSection,
  indexLabel,
  systemOnline,
  navLabels,
  backdropRef,
  panelRef,
  onClose,
  onNavClick,
}: NavPanelProps) {
  return (
    <>
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={onClose}
        className="pointer-events-none fixed inset-0 z-40 bg-bg/70 opacity-0 backdrop-blur-sm"
      />

      <nav
        id="site-nav-panel"
        ref={panelRef}
        aria-label={indexLabel}
        aria-hidden={!isOpen}
        className="pointer-events-none fixed right-6 top-20 z-50 w-[calc(100vw-3rem)] max-w-md rounded-2xl border border-line bg-surface/95 p-6 opacity-0 shadow-2xl backdrop-blur-2xl lg:right-12"
      >
        <div className="nav-panel-item mb-6 flex items-center justify-between border-b border-line/80 pb-4 font-mono text-[11px] tracking-[0.2em] text-text-muted">
          <span>{`00 // ${indexLabel}`}</span>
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
                  onClick={(e) => onNavClick(e, key)}
                  className="group flex items-center justify-between rounded-xl px-3 py-3.5 transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-blue-500"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-blue-300">{index}</span>
                    <span
                      className={`text-2xl font-medium tracking-tight transition-colors md:text-3xl ${
                        isActive ? 'text-text' : 'text-text/80 group-hover:text-text'
                      }`}
                    >
                      {navLabels[key]}
                    </span>
                  </span>
                  <span className="flex items-center gap-2">
                    {isActive && (
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blue-500" />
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
          <span>{systemOnline}</span>
          <span className="uppercase">{lang}</span>
        </div>
      </nav>
    </>
  );
}
