// Language types and utilities for Velvana Escapes i18n

export type LanguageCode =
  | "en" // English
  | "es" // Spanish
  | "fr" // French
  | "de" // German
  | "it" // Italian
  | "pt" // Portuguese
  | "zh" // Chinese (Simplified)
  | "ja" // Japanese
  | "ko" // Korean
  | "ar" // Arabic
  | "hi" // Hindi
  | "ru" // Russian
  | "sw" // Swahili
  | "tr" // Turkish
  | "nl" // Dutch
  | "pl" // Polish
  | "th" // Thai
  | "vi" // Vietnamese
  | "id" // Indonesian
  | "ms"; // Malay

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  direction: "ltr" | "rtl";
  locale: string;
}

export const LANGUAGES: Record<LanguageCode, Language> = {
  en: { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", direction: "ltr", locale: "en-US" },
  es: { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", direction: "ltr", locale: "es-ES" },
  fr: { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", direction: "ltr", locale: "fr-FR" },
  de: { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪", direction: "ltr", locale: "de-DE" },
  it: { code: "it", name: "Italian", nativeName: "Italiano", flag: "🇮🇹", direction: "ltr", locale: "it-IT" },
  pt: { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇵🇹", direction: "ltr", locale: "pt-PT" },
  zh: { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳", direction: "ltr", locale: "zh-CN" },
  ja: { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵", direction: "ltr", locale: "ja-JP" },
  ko: { code: "ko", name: "Korean", nativeName: "한국어", flag: "🇰🇷", direction: "ltr", locale: "ko-KR" },
  ar: { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦", direction: "rtl", locale: "ar-SA" },
  hi: { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳", direction: "ltr", locale: "hi-IN" },
  ru: { code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺", direction: "ltr", locale: "ru-RU" },
  sw: { code: "sw", name: "Swahili", nativeName: "Kiswahili", flag: "🇰🇪", direction: "ltr", locale: "sw-KE" },
  tr: { code: "tr", name: "Turkish", nativeName: "Türkçe", flag: "🇹🇷", direction: "ltr", locale: "tr-TR" },
  nl: { code: "nl", name: "Dutch", nativeName: "Nederlands", flag: "🇳🇱", direction: "ltr", locale: "nl-NL" },
  pl: { code: "pl", name: "Polish", nativeName: "Polski", flag: "🇵🇱", direction: "ltr", locale: "pl-PL" },
  th: { code: "th", name: "Thai", nativeName: "ไทย", flag: "🇹🇭", direction: "ltr", locale: "th-TH" },
  vi: { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt", flag: "🇻🇳", direction: "ltr", locale: "vi-VN" },
  id: { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia", flag: "🇮🇩", direction: "ltr", locale: "id-ID" },
  ms: { code: "ms", name: "Malay", nativeName: "Bahasa Melayu", flag: "🇲🇾", direction: "ltr", locale: "ms-MY" },
};

export const DEFAULT_LANGUAGE: LanguageCode = "en";

// Language options for UI
export const LANGUAGE_OPTIONS = Object.values(LANGUAGES).map((lang) => ({
  value: lang.code,
  label: `${lang.flag} ${lang.nativeName}`,
  shortLabel: `${lang.flag} ${lang.code.toUpperCase()}`,
}));

// Popular languages (shown first)
export const POPULAR_LANGUAGES: LanguageCode[] = [
  "en", "es", "fr", "de", "zh", "ja", "ar", "hi", "ru", "pt",
];

// All languages sorted by popularity then alphabetically
export const SORTED_LANGUAGES = [
  ...POPULAR_LANGUAGES,
  ...Object.keys(LANGUAGES).filter((code) => !POPULAR_LANGUAGES.includes(code as LanguageCode)) as LanguageCode[],
];

// Translation type - supports nested objects
export type TranslationValue = string | { [key: string]: TranslationValue };
export type Translations = Record<string, TranslationValue>;

// Get nested translation value
export function getTranslation(
  translations: Translations,
  key: string,
  params?: Record<string, string | number>
): string {
  const keys = key.split(".");
  let value: unknown = translations;

  for (const k of keys) {
    if (value && typeof value === "object" && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return key; // Return key if not found
    }
  }

  if (typeof value !== "string") {
    return key;
  }

  // Replace parameters
  if (params) {
    return value.replace(/\{(\w+)\}/g, (_, paramKey) => {
      return params[paramKey]?.toString() || `{${paramKey}}`;
    });
  }

  return value;
}

// Get language direction
export function getLanguageDirection(code: LanguageCode): "ltr" | "rtl" {
  return LANGUAGES[code]?.direction || "ltr";
}

// Get language locale
export function getLanguageLocale(code: LanguageCode): string {
  return LANGUAGES[code]?.locale || "en-US";
}