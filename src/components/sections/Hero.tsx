import { HeroAtmosphere } from '@/components/animations/HeroAtmosphere';
import { HeroContent } from './HeroContent';

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-bg">
      <HeroAtmosphere />
      <HeroContent />
    </section>
  );
}
