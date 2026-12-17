// Idiomas del sitio. El español vive en la raíz (/agendar); inglés y portugués
// llevan prefijo (/en/agendar, /pt/agendar). Ver proxy.ts.

export const locales = ["es", "en", "pt"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Código para <html lang> y para hreflang. */
export const htmlLang: Record<Locale, string> = {
  es: "es-AR",
  en: "en",
  pt: "pt-BR",
};

/** Código de Open Graph. */
export const ogLocale: Record<Locale, string> = {
  es: "es_AR",
  en: "en_US",
  pt: "pt_BR",
};

export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
};

export const SITE_URL = "https://www.studionovaire.com";

/**
 * Convierte una ruta del sitio a la del idioma pedido.
 * localizePath("en", "/agendar") → "/en/agendar"
 * localizePath("en", "/#faq")    → "/en#faq"
 * localizePath("es", "/agendar") → "/agendar"
 * Los links externos (http, mailto, wa.me) no se tocan.
 */
export function localizePath(locale: Locale, path: string): string {
  if (!path.startsWith("/")) return path;
  if (locale === defaultLocale) return path;

  const [pathname, hash] = path.split("#");
  const base = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return hash !== undefined ? `${base}#${hash}` : base;
}

/** Alternates para metadata: canonical del idioma actual + hreflang de los tres. */
export function alternatesFor(locale: Locale, path: string) {
  return {
    canonical: localizePath(locale, path),
    languages: {
      [htmlLang.es]: localizePath("es", path),
      [htmlLang.en]: localizePath("en", path),
      [htmlLang.pt]: localizePath("pt", path),
      "x-default": localizePath("es", path),
    },
  };
}

// Sin imports de diccionarios: los componentes de cliente pueden usarlo sin
// arrastrar los textos de los tres idiomas al navegador.
/** Reemplaza {marcadores} en un texto: fill("Ver {title}", { title: "X" }). */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  );
}
