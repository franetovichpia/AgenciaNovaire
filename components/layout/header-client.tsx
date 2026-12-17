"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Container } from "@/components/common/container";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import type { Locale } from "@/i18n/config";

export type HeaderClientProps = {
  locale: Locale;
  homeHref: string;
  bookHref: string;
  navigation: { name: string; href: string }[];
  languageHrefs: Record<Locale, string>;
  t: {
    homeLabel: string;
    bookMeeting: string;
    openMenu: string;
    closeMenu: string;
    themeLight: string;
    themeDark: string;
    language: string;
  };
};

export function HeaderClient({
  locale,
  homeHref,
  bookHref,
  navigation,
  languageHrefs,
  t,
}: HeaderClientProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = true;
  void scrolled;

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid
          ? "border-border/60 bg-background/85 text-foreground backdrop-blur-xl"
          : "border-white/15 bg-transparent text-white"
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            href={homeHref}
            className="text-[1.65rem]"
            onClick={closeMenu}
            aria-label={t.homeLabel}
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  solid
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher
              locale={locale}
              hrefs={languageHrefs}
              label={t.language}
            />

            <ThemeToggle labels={{ light: t.themeLight, dark: t.themeDark }} />

            <Link
              href={bookHref}
              className={`rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition hover:opacity-85 ${
                solid
                  ? "bg-primary text-primary-foreground"
                  : "bg-white text-black"
              }`}
            >
              {t.bookMeeting}
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle labels={{ light: t.themeLight, dark: t.themeDark }} />

            <button
              type="button"
              aria-label={isOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((current) => !current)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-current/25"
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {isOpen ? (
          <nav className="border-t border-border py-6 lg:hidden">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href={bookHref}
                onClick={closeMenu}
                className="mt-2 rounded-full bg-primary px-6 py-3 text-center text-sm font-semibold text-primary-foreground"
              >
                {t.bookMeeting}
              </Link>

              <div className="mt-2 border-t border-border pt-5">
                <LanguageSwitcher
                  locale={locale}
                  hrefs={languageHrefs}
                  label={t.language}
                  variant="inline"
                />
              </div>
            </div>
          </nav>
        ) : null}
      </Container>
    </header>
  );
}
