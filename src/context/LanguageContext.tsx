import { useEffect, useState, type ReactNode } from 'react';
import { LanguageContext, type Language } from './useLanguage';

const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'es';
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};
