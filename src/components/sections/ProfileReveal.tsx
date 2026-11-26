import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

interface ProfileRevealProps {
  forwardRef: React.Ref<HTMLDivElement>;
  nameRef: React.Ref<HTMLHeadingElement>;
  titleRef: React.Ref<HTMLHeadingElement>;
  /** Reduced-motion: seção normal em fluxo, já visível. */
  staticLayout?: boolean;
}

export const ProfileReveal: React.FC<ProfileRevealProps> = ({
  forwardRef,
  nameRef,
  titleRef,
  staticLayout = false,
}) => {
  const { t } = useLanguage();
  const layout = staticLayout
    ? 'relative min-h-screen'
    : 'absolute inset-0 invisible opacity-0 pointer-events-none';

  return (
    <div
      ref={forwardRef}
      className={`profile-layer z-20 flex flex-col items-center justify-center ${layout}`}
    >
      <h2 ref={nameRef} className="text-text font-semibold tracking-tight text-5xl md:text-7xl mb-8">
        Luiz Eduardo
      </h2>
      <div className="relative w-48 h-64 md:w-56 md:h-72 rounded-[40px] overflow-hidden border border-line">
        <Image src="/profilePicture.jpg" alt="Luiz Eduardo" fill className="object-cover" />
      </div>
      <h3 ref={titleRef} className="text-blue-300 font-mono text-sm mt-10">
        {t.heroSubtitle}
      </h3>
    </div>
  );
};
