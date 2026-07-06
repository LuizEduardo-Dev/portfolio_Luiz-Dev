import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

interface ProfileRevealProps {
  forwardRef: React.Ref<HTMLDivElement>;     // Plugado na <div className="profile-layer">
  nameRef: React.Ref<HTMLHeadingElement>;    // Plugado no <h2 className="text-5xl...">
  titleRef: React.Ref<HTMLHeadingElement>;   // Plugado no <h3 className="text-orange-500...">
}

export const ProfileReveal: React.FC<ProfileRevealProps> = ({ forwardRef, nameRef, titleRef }) => {
  const { t } = useLanguage();
  return (
    <div
      ref={forwardRef}
      className="profile-layer absolute inset-0 z-20 flex flex-col items-center justify-center invisible opacity-0 pointer-events-none"
    >
      <h2 ref={nameRef} className="text-white font-anton text-5xl md:text-7xl uppercase mb-8">Luiz Eduardo</h2>
      <div className="relative w-48 h-64 md:w-56 md:h-72 rounded-[40px] overflow-hidden border border-white/10">
        <Image src="/profilePicture.jpg" alt="Luiz Eduardo" fill className="object-cover" />
      </div>
      <h3 ref={titleRef} className="text-orange-500 font-mono text-sm mt-10">{t.heroSubtitle}</h3>
    </div>
  );
};