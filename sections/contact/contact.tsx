"use client";

import { FormEvent } from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";

import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { siteConfig } from "@/data/site";
import { fill } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";

export function Contact({ t }: { t: Dictionary["contact"] }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const business = formData.get("business");
    const service = formData.get("service");
    const message = formData.get("message");

    const text = encodeURIComponent(
      fill(t.messageTemplate, {
        name: String(name ?? ""),
        business: String(business ?? ""),
        service: String(service ?? ""),
        message: String(message ?? ""),
      }),
    );

    window.open(`${siteConfig.whatsapp}?text=${text}`, "_blank");
  }

  return (
    <section id="contact" className="card-section card-ink relative py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="left">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              {t.eyebrow}
            </span>

            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-5xl">
              {t.title} <span className="hl">{t.titleHighlight}</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-muted-foreground">
              {t.body}
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                  <MessageCircle className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">{t.whatsappLabel}</p>
                  <p className="mt-1 font-semibold">{t.whatsappCta}</p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">{t.emailLabel}</p>
                  <p className="mt-1 font-semibold">{siteConfig.email}</p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-border bg-card p-7 shadow-soft sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium">{t.name}</span>

                <input
                  required
                  name="name"
                  type="text"
                  placeholder={t.namePlaceholder}
                  className="h-14 w-full rounded-2xl border border-border bg-background px-4 text-sm"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium">{t.business}</span>

                <input
                  required
                  name="business"
                  type="text"
                  placeholder={t.businessPlaceholder}
                  className="h-14 w-full rounded-2xl border border-border bg-background px-4 text-sm"
                />
              </label>
            </div>

            <label className="mt-6 block space-y-2">
              <span className="text-sm font-medium">{t.service}</span>

              <select
                required
                name="service"
                defaultValue=""
                className="h-14 w-full rounded-2xl border border-border bg-background px-4 text-sm"
              >
                <option value="" disabled>
                  {t.servicePlaceholder}
                </option>
                {t.serviceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>

            <label className="mt-6 block space-y-2">
              <span className="text-sm font-medium">{t.idea}</span>

              <textarea
                required
                name="message"
                rows={6}
                placeholder={t.ideaPlaceholder}
                className="w-full resize-none rounded-2xl border border-border bg-background p-4 text-sm"
              />
            </label>

            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition hover:opacity-85"
            >
              {t.submit}
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              {t.note}
            </p>
          </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}