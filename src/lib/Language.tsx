import {createContext,useContext,useState,useEffect,useCallback,type ReactNode} from 'react';
import type {Language} from './content';
import {supportedLocales,getLocaleCopy,type LocaleCode,type LocaleCopy} from './hxTranslations';

const isLocale = (value: string | null | undefined): value is LocaleCode =>
  !!value && supportedLocales.includes(value as LocaleCode);

function detectUrlLocale(): LocaleCode | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang')?.toLowerCase();
    if (isLocale(q)) return q;
    const firstSeg = window.location.pathname.split('/').filter(Boolean)[0]?.toLowerCase();
    if (isLocale(firstSeg)) return firstSeg;
  } catch {
    // Ignore SSR/privacy restrictions.
  }
  return null;
}

function initialLocale(): LocaleCode {
  const fromUrl = detectUrlLocale();
  if (fromUrl) return fromUrl;

  try {
    const saved = localStorage.getItem('hx-language');
    if (isLocale(saved)) return saved;

    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const browserLanguage of preferred) {
      const languageCode = browserLanguage.toLowerCase().split('-')[0];
      if (isLocale(languageCode)) return languageCode;
    }
  } catch {
    // Browser privacy settings may block local storage or language detection.
  }
  return 'fr';
}

interface LanguageContextValue {
  /** Compatibility alias for older components that only distinguish French from English. */
  language: Language;
  /** Exact language selected by the visitor. */
  locale: LocaleCode;
  t: LocaleCopy;
  setLanguage: (locale: LocaleCode) => void;
  /** Gently aligns language to visitor's detected official country language unless URL or user already selected one. */
  setAutoLanguage: (locale: LocaleCode) => void;
}

const Context = createContext<LanguageContextValue>({
  language: 'fr',
  locale: 'fr',
  t: getLocaleCopy('fr'),
  setLanguage: () => {},
  setAutoLanguage: () => {},
});

export function LanguageProvider({children}:{children:ReactNode}) {
  const [locale,setLocale] = useState<LocaleCode>(initialLocale);
  const language: Language = locale === 'fr' ? 'fr' : 'en';
  const t = getLocaleCopy(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' || locale === 'he' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('hx-language',locale);
    } catch {
      // Preference storage is optional.
    }
  },[locale]);

  const setLanguage = useCallback((nextLocale: LocaleCode) => {
    if (!isLocale(nextLocale)) return;
    setLocale(nextLocale);
    try {
      localStorage.setItem('hx-language', nextLocale);
      localStorage.setItem('hx-language-manual', '1');
    } catch {
      // Optional storage.
    }
  }, []);

  const setAutoLanguage = useCallback((detectedLocale: LocaleCode) => {
    if (!isLocale(detectedLocale)) return;
    if (detectUrlLocale()) return;
    try {
      if (localStorage.getItem('hx-language-manual') === '1') return;
    } catch {
      // Ignore storage restrictions.
    }
    setLocale(detectedLocale);
  }, []);

  return (
    <Context.Provider value={{language,locale,t,setLanguage,setAutoLanguage}}>
      {children}
    </Context.Provider>
  );
}

export const useLanguage = () => useContext(Context);
