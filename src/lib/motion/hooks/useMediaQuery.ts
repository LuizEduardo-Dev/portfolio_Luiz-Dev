'use client';

import { useSyncExternalStore } from 'react';
import { MEDIA } from '../media';

/** Compatível com SSR: `false` no servidor e na hidratação. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function useIsDesktop(): boolean {
  return useMediaQuery(MEDIA.isDesktop);
}
