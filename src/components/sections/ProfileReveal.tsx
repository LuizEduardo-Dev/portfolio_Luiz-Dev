import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

// Provisório: seção estática. O reveal definitivo é definido na Fase 4.
export const ProfileReveal = () => {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-bg">
      <h2 className="text-text font-semibold tracking-tight text-5xl md:text-7xl mb-8">
        Luiz Eduardo
      </h2>
      <div className="relative w-48 h-64 md:w-56 md:h-72 rounded-[40px] overflow-hidden border border-line">
        <Image src="/profilePicture.jpg" alt="Luiz Eduardo" fill className="object-cover" />
      </div>
      <h3 className="text-blue-300 font-mono text-sm mt-10">{t.heroSubtitle}</h3>
    </section>
  );
};
