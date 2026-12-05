import { createContext } from 'react';
import type { Language } from '../data/siteConfig';

export interface LanguageContextValue {
  language: Language;
  dir: 'rtl' | 'ltr';
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);
