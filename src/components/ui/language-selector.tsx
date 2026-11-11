
import { useLanguage as useLanguageContext } from "@/contexts/language-context";
import { LANGUAGE_OPTIONS, POPULAR_LANGUAGES, LanguageCode } from "@/lib/i18n";

interface LanguageSelectorProps {
  variant?: "compact" | "full";
  className?: string;
}

export function LanguageSelector({ variant = "compact", className = "" }: LanguageSelectorProps) {
  const { language, setLanguage } = useLanguageContext();

  const handleChange = (value: string) => {
    setLanguage(value as LanguageCode);
  };

  if (variant === "compact") {
    return (
        <select
          value={language}
          onChange={(e) => handleChange(e.target.value)}
          className={`h-9 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground/70 outline-none transition-colors cursor-pointer hover:border-foreground/20 ${className}`}
          aria-label="Language"
        >
        {LANGUAGE_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-white text-velvana-charcoal">
            {opt.shortLabel}
          </option>
        ))}
      </select>
    );
  }

  // Full variant with native names
  const popular = LANGUAGE_OPTIONS.filter((opt) =>
    POPULAR_LANGUAGES.includes(opt.value as LanguageCode)
  );
  const others = LANGUAGE_OPTIONS.filter(
    (opt) => !POPULAR_LANGUAGES.includes(opt.value as LanguageCode)
  );

  return (
    <div className={className}>
        <select
          value={language}
          onChange={(e) => handleChange(e.target.value)}
          className="h-10 w-full rounded-lg border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors hover:border-foreground/20 cursor-pointer"
          aria-label="Language"
        >
        <optgroup label="Popular">
          {popular.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white text-velvana-charcoal">
              {opt.label}
            </option>
          ))}
        </optgroup>
        <optgroup label="All Languages">
          {others.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white text-velvana-charcoal">
              {opt.label}
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  );
}