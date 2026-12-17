import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Video } from "lucide-react";

import { BookingForm } from "@/components/booking/booking-form";
import { Container } from "@/components/common/container";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { getDictionary } from "@/i18n";
import {
  alternatesFor,
  isLocale,
  localizePath,
  locales,
  type Locale,
} from "@/i18n/config";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/agendar">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  return {
    title: t.bookingTitle,
    description: t.bookingDescription,
    alternates: alternatesFor(lang, "/agendar"),
  };
}

export default async function BookingPage({
  params,
}: PageProps<"/[lang]/agendar">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const t = getDictionary(lang);
  const languageHrefs = Object.fromEntries(
    locales.map((item) => [item, localizePath(item, "/agendar")]),
  ) as Record<Locale, string>;

  return (
    <main className="min-h-screen py-8 sm:py-12">
      <Container>
        <div className="flex items-center justify-between gap-4">
          <Link
            href={localizePath(lang, "/")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> {t.booking.back}
          </Link>

          <LanguageSwitcher
            locale={lang}
            hrefs={languageHrefs}
            label={t.header.language}
          />
        </div>

        <div className="mt-8 overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft lg:grid lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="relative overflow-hidden bg-foreground p-8 text-white sm:p-12">
            <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-primary/30 blur-[100px]" />
            <span className="relative text-sm font-semibold uppercase tracking-[0.22em] text-[#cdbda9]">
              {t.booking.eyebrow}
            </span>
            <h1 className="relative mt-5 font-display text-3xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-4xl">
              {t.booking.title}
            </h1>
            <p className="relative mt-6 text-sm leading-7 text-white/65">
              {t.booking.body}
            </p>
            <div className="relative mt-10 space-y-4 border-t border-white/10 pt-8">
              <div className="flex items-center gap-3 text-sm text-white/75">
                <Clock3 className="h-5 w-5 text-[#cdbda9]" /> {t.booking.duration}
              </div>
              <div className="flex items-center gap-3 text-sm text-white/75">
                <Video className="h-5 w-5 text-[#cdbda9]" /> {t.booking.virtual}
              </div>
            </div>
          </aside>

          <BookingForm
            t={t.booking.form}
            homeHref={localizePath(lang, "/")}
          />
        </div>
      </Container>
    </main>
  );
}
