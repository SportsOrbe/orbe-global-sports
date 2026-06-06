import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import es from "@/locales/es";
import en from "@/locales/en";

const translations = { es, en } as const;
export type Locale = keyof typeof translations;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const I18nContext = createContext<{
  locale: Locale;
  t: any;
  setLocale: (l: Locale) => void;
}>({ locale: "es", t: es, setLocale: () => {} });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("es");
  const t = translations[locale];
  const handleSetLocale = useCallback((l: Locale) => setLocale(l), []);

  return (
    <I18nContext.Provider value={{ locale, t, setLocale: handleSetLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  return useContext(I18nContext);
}
