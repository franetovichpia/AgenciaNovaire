import { HeaderClient } from "@/components/layout/header-client";
import { getDictionary } from "@/i18n";
import { localizePath, locales, type Locale } from "@/i18n/config";

type HeaderProps = {
  locale: Locale;
  /** Ruta de la página actual sin prefijo de idioma ("/", "/agendar"…). */
  path: string;
};

// Arma en el servidor los textos y links del idioma actual y se los pasa al
// componente interactivo, así el navegador no recibe los tres diccionarios.
export function Header({ locale, path }: HeaderProps) {
  const t = getDictionary(locale);
  const to = (href: string) => localizePath(locale, href);

  const navigation = [
    { name: t.nav.solutions, href: to("/#solutions") },
    { name: t.nav.services, href: to("/#services") },
    { name: t.nav.projects, href: to("/#projects") },
    { name: t.nav.about, href: to("/#about") },
    { name: t.nav.faq, href: to("/#faq") },
    { name: t.nav.book, href: to("/agendar") },
  ];

  const languageHrefs = Object.fromEntries(
    locales.map((item) => [item, localizePath(item, path)]),
  ) as Record<Locale, string>;

  return (
    <HeaderClient
      locale={locale}
      homeHref={to("/")}
      bookHref={to("/agendar")}
      navigation={navigation}
      languageHrefs={languageHrefs}
      t={t.header}
    />
  );
}
