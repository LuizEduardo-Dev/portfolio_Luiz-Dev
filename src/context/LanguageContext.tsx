'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '@/lib/i18n/translations';
import type { Language } from '@/types/project';

export { translations };

interface LanguageContextType {
  lang: Language;
  t: typeof translations.pt;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('pt');

  useEffect(() => {
    const storedLang = localStorage.getItem('portfolio_lang') as Language | null;
    if (storedLang === 'pt' || storedLang === 'en') {
      setLang(storedLang);
    } else if (navigator.language.toLowerCase().startsWith('en')) {
      setLang('en');
      localStorage.setItem('portfolio_lang', 'en');
    } else {
      localStorage.setItem('portfolio_lang', 'pt');
    }
  }, []);

  const toggleLang = () => {
    setLang((prev) => {
      const next: Language = prev === 'pt' ? 'en' : 'pt';
      localStorage.setItem('portfolio_lang', next);
      return next;
    });
  };

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
