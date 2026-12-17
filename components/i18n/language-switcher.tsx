"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { Flag } from "@/components/i18n/flags";
import { localeNames, locales, type Locale } from "@/i18n/config";

type LanguageSwitcherProps = {
  locale: Locale;
  /** Link a esta misma página en cada idioma. */
  hrefs: Record<Locale, string>;
  label: string;
  /** "menu": desplegable (escritorio). "inline": los tres en fila (menú móvil). */
  variant?: "menu" | "inline";
};

export function LanguageSwitcher({
  locale,
  hrefs,
  label,
  variant = "menu",
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Cierra al hacer clic afuera o con Escape.
  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "inline") {
    return (
      <div role="group" aria-label={label} className="flex gap-2">
        {locales.map((item) => (
          <a
            key={item}
            href={hrefs[item]}
            hrefLang={item}
            lang={item}
            aria-current={item === locale ? "true" : undefined}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              item === locale
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
            }`}
          >
            <Flag locale={item} />
            {item}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${label}: ${localeNames[locale]}`}
        className="flex h-11 items-center gap-2 rounded-full border border-current/25 px-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition hover:border-foreground"
      >
        <Flag locale={locale} />
        {locale}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-48 overflow-hidden rounded-2xl border border-border bg-card p-1.5 text-card-foreground shadow-xl">
          {locales.map((item) => (
            <a
              key={item}
              href={hrefs[item]}
              hrefLang={item}
              lang={item}
              aria-current={item === locale ? "true" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition hover:bg-muted ${
                item === locale ? "font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Flag locale={item} />
              <span className="flex-1">{localeNames[item]}</span>
              {item === locale ? <Check className="h-4 w-4" /> : null}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
