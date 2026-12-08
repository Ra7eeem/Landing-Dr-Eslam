export const locales = ["ar", "en", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isRtlLocale(locale: string): boolean {
  return locale === "ar";
}
