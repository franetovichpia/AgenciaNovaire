import { getNiches } from "@/data/niches";
import { zonePages } from "@/data/zones";
import { siteConfig } from "@/data/site";
import { getDictionary } from "@/i18n";
import { htmlLang, localizePath, SITE_URL, type Locale } from "@/i18n/config";

export { SITE_URL };
export const SITE_NAME = "Novaire Studio";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: "Novaire",
    url: SITE_URL,
    image: `${SITE_URL}/og.jpg`,
    logo: `${SITE_URL}/og.jpg`,
    description: getDictionary(locale).meta.orgDescription,
    email: siteConfig.email,
    telephone: "+541121542210",
    areaServed: [
      { "@type": "Country", name: "Argentina" },
      ...zonePages.flatMap((zone) =>
        zone.groups.flatMap((group) =>
          group.places.map((place) =>
            zone.slug === "exterior"
              ? { "@type": "Country", name: place }
              : { "@type": "City", name: place },
          ),
        ),
      ),
    ],
    knowsAbout: [
      "Diseño web",
      "Desarrollo web a medida",
      "Tiendas online",
      "Sistemas de gestión",
      "Sistemas de reserva de turnos",
      "Automatización de procesos",
    ],
    sameAs: [siteConfig.instagram.split("?")[0]],
    priceRange: "$$",
    slogan: "Diseño web para profesionales y empresas",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de diseño y desarrollo web",
      itemListElement: [
        ...[
          "Páginas web profesionales a medida",
          "Sistemas de gestión a medida",
          "Tiendas online y e-commerce",
          "Aplicaciones móviles",
          "Diseño UI/UX e interfaces digitales",
          "Automatización de procesos",
          "Reserva de turnos online",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
        ...getNiches(locale).map((niche) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: niche.seoTitle,
            url: `${SITE_URL}${localizePath(locale, niche.path)}`,
          },
        })),
      ],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: [htmlLang.es, htmlLang.en, htmlLang.pt],
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(
  locale: Locale,
  trail: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${localizePath(locale, item.path)}`,
    })),
  };
}

export function serviceSchema(
  locale: Locale,
  input: {
    name: string;
    description: string;
    path: string;
  },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: getDictionary(locale).meta.serviceType,
    description: input.description,
    url: `${SITE_URL}${localizePath(locale, input.path)}`,
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "Country", name: "Argentina" }],
    inLanguage: htmlLang[locale],
  };
}
