import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Playfair_Display, Manrope, Space_Grotesk } from "next/font/google";

import "../globals.css";

import { JsonLd } from "@/components/common/json-ld";
import { getDictionary } from "@/i18n";
import {
  alternatesFor,
  htmlLang,
  isLocale,
  locales,
  ogLocale,
  SITE_URL,
} from "@/i18n/config";
import { founderSchema, organizationSchema, websiteSchema } from "@/lib/seo";

// Tipografías
// Serif para títulos, acentos en cursiva y el logotipo
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

const evolveSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-evolve",
});

// Configuración del tema
const themeScript = `
  (function () {
    try {
      var stored = window.localStorage.getItem("novaire-theme");
      var theme =
        stored === "dark" || stored === "light"
          ? stored
          : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      document.documentElement.setAttribute("data-theme", theme);
    } catch (error) {}
  })();
`;

// Se generan las tres versiones del sitio; cualquier otro prefijo es 404.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).meta;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.defaultTitle,
      template: "%s | Novaire Studio",
    },
    description: t.description,
    applicationName: "Novaire Studio",
    alternates: alternatesFor(lang, "/"),
    // Códigos de verificación de Google Search Console y Bing Webmaster Tools.
    // Se cargan como variables de entorno en Vercel (ver docs/seo-geo.md).
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      url: SITE_URL,
      siteName: "Novaire Studio",
      title: t.ogTitle,
      description: t.ogDescription,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: t.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.ogTitle,
      description: t.twitterDescription,
      images: ["/og.jpg"],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={htmlLang[lang]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd
          data={[organizationSchema(lang), founderSchema(lang), websiteSchema()]}
        />
      </head>

      <body
        className={`${playfair.variable} ${manrope.variable} ${evolveSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
