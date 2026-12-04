import { getRelativeLocaleUrl } from "astro:i18n";

export type Locale = "id" | "en";

export function normalizeLocale(locale?: string): Locale {
  return locale === "en" ? "en" : "id";
}

export function getLocalizedHref(locale: Locale, path = "", hash = ""): string {
  const raw = getRelativeLocaleUrl(locale, path);
  const clean = path ? raw.replace(/\/+$/, "") : raw;
  return hash ? `${clean}#${hash.replace(/^#/, "")}` : clean;
}

export function getSwitchLocaleHref(currentPath: string, targetLocale: Locale): string {
  const normalizedPath = currentPath.replace(/\/+$/, "") || "/";
  const isCatalog = normalizedPath === "/katalog" || normalizedPath === "/en/katalog";
  return getLocalizedHref(targetLocale, isCatalog ? "katalog" : "");
}
