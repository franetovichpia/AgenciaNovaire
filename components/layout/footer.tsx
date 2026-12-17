import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/common/container";
import { getNiches } from "@/data/niches";
import { getZonePages } from "@/data/zones";
import { siteConfig } from "@/data/site";
import { getDictionary } from "@/i18n";
import { localizePath, type Locale } from "@/i18n/config";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const to = (href: string) => localizePath(locale, href);
  const niches = getNiches(locale);
  const zonePages = getZonePages(locale);
  const navigation = [
    { name: t.nav.solutions, href: to("/#solutions") },
    { name: t.nav.services, href: to("/#services") },
    { name: t.nav.projects, href: to("/#projects") },
    { name: t.nav.about, href: to("/#about") },
    { name: t.nav.faq, href: to("/#faq") },
    { name: t.nav.book, href: to("/agendar") },
  ];

  return (
    <footer className="card-section card-ink py-14 text-white">
      <Container>
        <div className="grid gap-10 border-b border-white/15 pb-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <Link
              href={to("/")}
              className="text-6xl text-white sm:text-7xl"
              aria-label={t.header.homeLabel}
            >
              <Logo tagline />
            </Link>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/50">
              {t.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                {t.footer.navigation}
              </p>

              <div className="mt-5 flex flex-col gap-3">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                {t.footer.websFor}
              </p>

              <div className="mt-5 flex flex-col gap-3">
                {niches.map((item) => (
                  <Link
                    key={item.slug}
                    href={to(item.path)}
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
                {zonePages.map((zone) => (
                  <Link
                    key={zone.slug}
                    href={to(zone.path)}
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {zone.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                {t.footer.contact}
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white"
                >
                  {t.contact.emailLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={siteConfig.instagram}
                  className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white"
                >
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Novaire. {t.footer.rights}
          </p>

          <p>{t.footer.madeBy}</p>
        </div>
      </Container>
    </footer>
  );
}
