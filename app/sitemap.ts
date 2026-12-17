import type { MetadataRoute } from "next";

import { getNiches } from "@/data/niches";
import { zonePages } from "@/data/zones";
import { htmlLang, localizePath, locales, SITE_URL } from "@/i18n/config";

// Cada página aparece en los tres idiomas, con sus alternativas (hreflang)
// para que Google muestre la versión correcta según el idioma de quien busca.
function entry(
  path: string,
  priority: number,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((locale) => [
      htmlLang[locale],
      `${SITE_URL}${localizePath(locale, path)}`,
    ]),
  );

  return locales.map((locale) => ({
    url: `${SITE_URL}${localizePath(locale, path)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry("/", 1),
    ...entry("/agendar", 0.6),
    ...zonePages.flatMap((zone) => entry(zone.path, 0.7)),
    ...getNiches("es").flatMap((niche) => entry(niche.path, 0.8)),
  ];
}
