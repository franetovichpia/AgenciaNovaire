import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NichePage } from "@/components/niche/niche-page";
import { getNiche } from "@/data/niches";
import { alternatesFor, isLocale, localizePath, ogLocale, SITE_URL } from "@/i18n/config";

const SLUG = "concesionarias";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/web-para-concesionarias">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const niche = getNiche(lang, SLUG);

  return {
    title: niche.seoTitle,
    description: niche.seoDescription,
    alternates: alternatesFor(lang, niche.path),
    openGraph: {
      title: `${niche.seoTitle} | Novaire Studio`,
      description: niche.seoDescription,
      url: `${SITE_URL}${localizePath(lang, niche.path)}`,
      siteName: "Novaire Studio",
      locale: ogLocale[lang],
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/web-para-concesionarias">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <NichePage niche={getNiche(lang, SLUG)} locale={lang} />;
}
