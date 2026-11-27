import type Lenis from 'lenis';
import { DURATION } from '@/lib/motion/tokens';

const TARGET_KEY = 'scroll_target';
const PROJECT_INDEX_KEY = 'scroll_project_index';

export function saveScrollTarget(sectionId: string): void {
  sessionStorage.setItem(TARGET_KEY, sectionId);
}

export function saveProjectIndex(index: number): void {
  sessionStorage.setItem(PROJECT_INDEX_KEY, String(index));
}

export function readPendingScrollTarget(): string | null {
  return (
    sessionStorage.getItem(TARGET_KEY) ??
    (window.location.hash.length > 1 ? window.location.hash.slice(1) : null)
  );
}

export function readSavedProjectIndex(): number {
  const parsed = Number(sessionStorage.getItem(PROJECT_INDEX_KEY) ?? '0');
  return Number.isFinite(parsed) ? parsed : 0;
}

export function clearPendingScrollTarget(): void {
  sessionStorage.removeItem(TARGET_KEY);
  sessionStorage.removeItem(PROJECT_INDEX_KEY);
}

/** Curva exponencial de precisão usada no scroll programático do Lenis. */
export function precisionScrollEasing(x: number): number {
  return Math.min(1, 1.001 - Math.pow(2, -10 * x));
}

export function scrollToPosition(
  lenis: Lenis | undefined,
  target: number | string,
  reduced: boolean,
  immediate = false,
): void {
  if (immediate) {
    if (lenis) {
      lenis.scrollTo(target, { immediate: true, force: true });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'auto' });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'auto' });
    }
    return;
  }

  if (lenis && !reduced) {
    lenis.scrollTo(target, {
      offset: 0,
      duration: DURATION.hero,
      easing: precisionScrollEasing,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}
