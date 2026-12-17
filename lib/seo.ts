import { getNiches } from "@/data/niches";
import type { Project } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { zonePages } from "@/data/zones";
import { getDictionary } from "@/i18n";
import { htmlLang, localizePath, SITE_URL, type Locale } from "@/i18n/config";

// Datos estructurados (schema.org). Es lo que leen Google y los asistentes de IA
// para entender quién es Novaire, qué hace, dónde trabaja y en qué idiomas.

export { SITE_URL };
export const SITE_NAME = "Novaire Studio";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;

const PHONE = "+541121542210";

/** Países fuera de Argentina con los que se trabaja (de la página de exterior). */
const exteriorCountries =
  zonePages
    .find((zone) => zone.slug === "exterior")
    ?.groups.flatMap((group) => group.places) ?? [];

const countriesServed = [
  { "@type": "Country", name: "Argentina" },
  ...exteriorCountries.map((name) => ({ "@type": "Country", name })),
];

const citiesServed = zonePages
  .filter((zone) => zone.slug !== "exterior")
  .flatMap((zone) => zone.groups.flatMap((group) => group.places))
  .map((name) => ({ "@type": "City", name }));

export function organizationSchema(locale: Locale) {
  const t = getDictionary(locale);

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["Novaire", "Studio Novaire"],
    url: SITE_URL,
    image: `${SITE_URL}/og.jpg`,
    logo: `${SITE_URL}/og.jpg`,
    description: t.meta.orgDescription,
    slogan: t.meta.slogan,
    foundingDate: "2025-08",
    founder: { "@id": FOUNDER_ID },
    email: siteConfig.email,
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
    areaServed: [...countriesServed, ...citiesServed],
    knowsLanguage: ["es", "en", "pt"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: PHONE,
      email: siteConfig.email,
      url: `${SITE_URL}${localizePath(locale, "/agendar")}`,
      availableLanguage: ["Spanish", "English", "Portuguese"],
      areaServed: ["AR", "UY", "CL", "PY", "MX", "CO", "ES", "US"],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "14:00",
      },
    ],
    knowsAbout: [
      ...t.services.items.map((item) => item.title),
      t.meta.bookingService,
      "Next.js",
      "Three.js",
      "WebGL",
      "SEO",
    ],
    sameAs: [siteConfig.instagram.split("?")[0]],
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.meta.serviceType,
      itemListElement: [
        ...[...t.services.items.map((item) => item.title), t.meta.bookingService].map(
          (name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          }),
        ),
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

export function founderSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "María Pía Franetovich",
    jobTitle: getDictionary(locale).meta.founderRole,
    worksFor: { "@id": ORG_ID },
    knowsLanguage: ["es", "en", "pt"],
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

/** Portfolio: cada proyecto publicado como trabajo de Novaire, con su link. */
export function portfolioSchema(locale: Locale, projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: getDictionary(locale).meta.portfolioName,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        genre: project.category,
        ...(project.url ? { url: project.url } : {}),
        image: `${SITE_URL}${project.images[0]}`,
        creator: { "@id": ORG_ID },
        inLanguage: htmlLang[locale],
      },
    })),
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
    areaServed: countriesServed,
    availableLanguage: ["Spanish", "English", "Portuguese"],
    inLanguage: htmlLang[locale],
  };
}
