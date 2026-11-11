import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import {
  LanguageCode,
  LANGUAGES,
  DEFAULT_LANGUAGE,
  getLanguageDirection,
  getLanguageLocale,
  getTranslation,
  Translations,
} from "@/lib/i18n";

// Import all translation files
import en from "@/locales/en.json";
import es from "@/locales/es.json";
import fr from "@/locales/fr.json";
import de from "@/locales/de.json";
import it from "@/locales/it.json";
import pt from "@/locales/pt.json";
import zh from "@/locales/zh.json";
import ja from "@/locales/ja.json";
import ko from "@/locales/ko.json";
import ar from "@/locales/ar.json";
import hi from "@/locales/hi.json";
import ru from "@/locales/ru.json";
import sw from "@/locales/sw.json";
import tr from "@/locales/tr.json";
import nl from "@/locales/nl.json";
import pl from "@/locales/pl.json";
import th from "@/locales/th.json";
import vi from "@/locales/vi.json";
import id from "@/locales/id.json";
import ms from "@/locales/ms.json";

const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en, es, fr, de, it, pt, zh, ja, ko, ar, hi, ru, sw, tr, nl, pl, th, vi, id, ms,
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  direction: "ltr" | "rtl";
  locale: string;
  languageInfo: (typeof LANGUAGES)[LanguageCode];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "velvana-language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE);

  // Restore the saved or browser language after hydration so server and client markup match.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
      if (saved && TRANSLATIONS[saved]) {
        setLanguageState(saved);
        return;
      }
    } catch {}
    try {
      const browserLang = navigator.language.split("-")[0] as LanguageCode;
      if (TRANSLATIONS[browserLang]) setLanguageState(browserLang);
    } catch {}
  }, []);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
    // Update document direction and lang attribute
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = getLanguageDirection(lang);
    }
  }, []);

  // Set initial document attributes
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.dir = getLanguageDirection(language);
    }
  }, [language]);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => {
      const translations = TRANSLATIONS[language] || TRANSLATIONS[DEFAULT_LANGUAGE];
      return getTranslation(translations, key, params);
    },
    [language]
  );

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
    direction: getLanguageDirection(language),
    locale: getLanguageLocale(language),
    languageInfo: LANGUAGES[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export function useTranslation() {
  const { t } = useLanguage();
  return t;
}