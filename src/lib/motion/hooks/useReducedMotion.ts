'use client';

import { MEDIA } from '../media';
import { useMediaQuery } from './useMediaQuery';

export function useReducedMotion(): boolean {
  return useMediaQuery(MEDIA.reduce);
}
