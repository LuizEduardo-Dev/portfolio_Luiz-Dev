import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import { useGSAP } from '@gsap/react';
import { EASE, EASE_CURVES } from '@/lib/motion/tokens';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);
  CustomEase.create(EASE.out, EASE_CURVES.out);
  CustomEase.create(EASE.inOut, EASE_CURVES.inOut);
  CustomEase.create(EASE.expo, EASE_CURVES.expo);
}

export * from 'gsap';
export { ScrollTrigger, SplitText, CustomEase, useGSAP };
export default gsap;
