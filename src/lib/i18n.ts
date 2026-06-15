import en from "./i18n/en.json";
import zh from "./i18n/zh.json";

export type Locale = "en" | "zh";

const locales: Record<Locale, typeof en> = { en, zh };

export function getLocale(pathname: string): Locale {
  if (pathname.startsWith("/zh")) return "zh";
  return "en";
}

export function t(locale: Locale, key: string): string {
  const keys = key.split(".");
  let result: unknown = locales[locale];
  for (const k of keys) {
    if (result && typeof result === "object" && k in result) {
      result = (result as Record<string, unknown>)[k];
    } else {
      // Fallback to English
      let fallback: unknown = en;
      for (const fk of keys) {
        if (fallback && typeof fallback === "object" && fk in fallback) {
          fallback = (fallback as Record<string, unknown>)[fk];
        } else {
          return key;
        }
      }
      return typeof fallback === "string" ? fallback : key;
    }
  }
  return typeof result === "string" ? result : key;
}

export function getPath(locale: Locale, path: string): string {
  if (locale === "zh") {
    return `/zh${path}`;
  }
  return path;
}
