import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/common/json-ld";
import { Ticker } from "@/components/editorial/ticker";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getFaq } from "@/data/faq";
import { getNiches } from "@/data/niches";
import { getProjects } from "@/data/projects";
import { getDictionary } from "@/i18n";
import { alternatesFor, isLocale, localizePath, ogLocale, SITE_URL } from "@/i18n/config";
import { faqSchema, portfolioSchema } from "@/lib/seo";
import { About } from "@/sections/about/about";
import { Contact } from "@/sections/contact/contact";
import { Faq } from "@/sections/faq/faq";
import { Hero } from "@/sections/hero/hero";
import { Needs } from "@/sections/needs/needs";
import { Niches } from "@/sections/niches/niches";
import { Projects } from "@/sections/projects/projects";
import { Services } from "@/sections/services/services";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).meta;

  return {
    title: { absolute: t.homeTitle },
    description: t.homeDescription,
    alternates: alternatesFor(lang, "/"),
    openGraph: {
      title: t.homeOgTitle,
      description: t.homeOgDescription,
      url: `${SITE_URL}${localizePath(lang, "/")}`,
      siteName: "Novaire Studio",
      locale: ogLocale[lang],
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const t = getDictionary(lang);
  const questions = getFaq(lang);
  const projects = getProjects(lang);

  return (
    <>
      <JsonLd data={[faqSchema(questions), portfolioSchema(lang, projects)]} />
      <Header locale={lang} path="/" />

      <main id="contenido-principal" className="pt-16">
        <Hero locale={lang} t={t.hero} />
        <Ticker locale={lang} />
        <Needs t={t.needs} />
        <Services t={t.services} />
        <Niches locale={lang} t={t.niches} niches={getNiches(lang)} />
        <Projects
          t={t.projects}
          modal={t.modal}
          projects={projects}
        />
        <About t={t.about} />
        <Faq locale={lang} t={t.faq} questions={questions} />
        <Contact t={t.contact} />
      </main>

      <Footer locale={lang} />
    </>
  );
}
