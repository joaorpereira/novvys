import type { Locale } from "../i18n/config";
import { defaultLocale } from "../i18n/config";

/** Ensure HTML paths end with a trailing slash (except bare `/`). */
export function ensureTrailingSlash(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

/** Normalize any locale-specific path to the default (pt) path. */
export function toDefaultLocalePath(path: string): string {
  if (path === "/en" || path === "/en/") return "/";
  if (path.startsWith("/en/")) return ensureTrailingSlash(path.slice(3) || "/");
  if (path === "/es" || path === "/es/") return "/";
  if (path.startsWith("/es/")) return ensureTrailingSlash(path.slice(3) || "/");
  return ensureTrailingSlash(path);
}

export function toLocalePath(defaultPath: string, locale: Locale): string {
  const normalized = ensureTrailingSlash(defaultPath || "/");
  if (locale === defaultLocale) return normalized;
  if (normalized === "/") return `/${locale}/`;
  return ensureTrailingSlash(`/${locale}${normalized}`);
}

/** Pages published only in Portuguese (e.g. Google Ads landing pages). */
export const PT_ONLY_PATHS = new Set(["/desenvolvimento-de-software/"]);

/** Whether the page has EN/ES counterparts (controls hreflang and the language switcher). */
export function hasTranslations(path: string): boolean {
  return !PT_ONLY_PATHS.has(toDefaultLocalePath(path));
}

export function getAlternateUrls(canonicalPath: string): Record<Locale, string> {
  const base = toDefaultLocalePath(canonicalPath);
  if (PT_ONLY_PATHS.has(base)) {
    return { pt: base, en: toLocalePath("/", "en"), es: toLocalePath("/", "es") };
  }
  return {
    pt: toLocalePath(base, "pt"),
    en: toLocalePath(base, "en"),
    es: toLocalePath(base, "es"),
  };
}
