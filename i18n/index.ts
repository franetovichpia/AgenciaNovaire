import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { es, type Dictionary } from "./dictionaries/es";
import { pt } from "./dictionaries/pt";

export * from "./config";
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { es, en, pt };

/** Diccionario de textos de un idioma. Usar en componentes de servidor y pasar
 *  a los de cliente solo la parte que necesitan (así no se envían los tres idiomas). */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
