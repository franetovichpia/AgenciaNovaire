import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ZonePageView } from "@/components/zones/zone-page";
import { getZonePage } from "@/data/zones";
import { alternatesFor, isLocale, localizePath, ogLocale, SITE_URL } from "@/i18n/config";

const SLUG = "buenos-aires";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/diseno-web-buenos-aires">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const page = getZonePage(lang, SLUG);

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: alternatesFor(lang, page.path),
    openGraph: {
      title: `${page.seoTitle} | Novaire Studio`,
      description: page.seoDescription,
      url: `${SITE_URL}${localizePath(lang, page.path)}`,
      siteName: "Novaire Studio",
      locale: ogLocale[lang],
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/diseno-web-buenos-aires">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ZonePageView page={getZonePage(lang, SLUG)} locale={lang} />;
}
