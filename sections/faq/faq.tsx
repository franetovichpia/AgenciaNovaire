"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";

import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import type { FaqItem } from "@/data/faq";
import { siteConfig } from "@/data/site";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";

type FaqT = Dictionary["faq"];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function Faq({
  locale,
  t,
  questions,
}: {
  locale: Locale;
  t: FaqT;
  questions: FaqItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [open, setOpen] = useState<number | null>(0);
  const [inView, setInView] = useState(0);

  // Progreso de lectura de la lista: mueve la barra y el "?" de fondo.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const markY = useTransform(sectionProgress, [0, 1], [120, -160]);
  const markRotate = useTransform(sectionProgress, [0, 1], [-8, 10]);

  // Qué pregunta está a la altura de la mitad de la pantalla.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset.index ?? 0,
            );
            setInView(index);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    itemRefs.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function toggle(index: number) {
    setOpen((current) => (current === index ? null : index));
    setInView(index);
  }

  const whatsappHref = `${siteConfig.whatsapp}?text=${encodeURIComponent(
    t.whatsappMessage,
  )}`;

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="card-section relative bg-background py-16 sm:py-24"
    >
      {/* Signo de pregunta gigante con paralaje */}
      <motion.span
        aria-hidden="true"
        style={{ y: markY, rotate: markRotate }}
        className="pointer-events-none absolute -left-6 top-10 hidden select-none font-display text-[26rem] italic leading-none text-foreground/[0.035] lg:block"
      >
        ?
      </motion.span>

      <Container>
        <div className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Columna izquierda: acompaña el scroll */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal direction="left">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                {t.eyebrow}
              </span>

              <h2 className="mt-5 font-display text-5xl sm:text-6xl">
                {t.title} <span className="italic">{t.titleAccent}</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-8 text-muted-foreground">
                {t.body}
              </p>

              {/* Contador dinámico de la pregunta en pantalla */}
              <div className="mt-12 hidden lg:block">
                <div className="flex items-end gap-3">
                  <div className="relative h-[5.5rem] overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={inView}
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        exit={{ y: "-100%", opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="block font-display text-[5.5rem] italic leading-none"
                      >
                        {pad(inView + 1)}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="pb-3 text-sm tracking-[0.2em] text-muted-foreground">
                    / {pad(questions.length)}
                  </span>
                </div>

                <div className="relative mt-4 h-6 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={inView}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="truncate text-sm text-muted-foreground"
                    >
                      {questions[inView]?.question}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="mt-5 h-px w-full max-w-md bg-border">
                  <motion.div
                    style={{ scaleX: progress }}
                    className="h-px origin-left bg-foreground"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Columna derecha: acordeón */}
          <div ref={listRef} className="border-t border-border">
            {questions.map((item, index) => {
              const isOpen = open === index;
              const isFocus = inView === index || isOpen;

              return (
                <div
                  key={item.question}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  data-index={index}
                  className={`border-b border-border transition-opacity duration-500 lg:hover:opacity-100 ${
                    isFocus ? "opacity-100" : "lg:opacity-45"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      id={`faq-question-${index}`}
                      className="group flex w-full items-center gap-5 py-7 text-left sm:gap-7 lg:py-9"
                    >
                      <span className="w-6 shrink-0 text-xs tracking-[0.15em] text-muted-foreground">
                        {pad(index + 1)}
                      </span>

                      <span className="flex-1 font-display text-xl leading-snug tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-1 sm:text-2xl">
                        {item.question}
                      </span>

                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                          isOpen
                            ? "rotate-45 border-foreground bg-foreground text-background"
                            : "border-border group-hover:border-foreground"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  {/* La respuesta queda siempre en el HTML (bueno para SEO); solo se anima la altura */}
                  <motion.div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-8 pl-11 text-base leading-8 text-muted-foreground sm:pl-[3.25rem]">
                      {item.answer}
                    </p>
                  </motion.div>
                </div>
              );
            })}

            <div className="mt-12">
              <HelpCard
                whatsappHref={whatsappHref}
                bookHref={localizePath(locale, "/agendar")}
                t={t}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function HelpCard({
  whatsappHref,
  bookHref,
  t,
}: {
  whatsappHref: string;
  bookHref: string;
  t: FaqT;
}) {
  return (
    <div className="card-ink flex flex-col gap-6 rounded-[1.75rem] p-7 sm:p-9">
      <div>
        <p className="font-display text-2xl leading-tight">
          {t.helpTitle} <span className="italic">{t.helpTitleAccent}</span>
        </p>
        <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
          {t.helpText}
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#f7f6f2] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0a0a0a] transition hover:bg-white"
        >
          <MessageCircle className="h-4 w-4" />
          {t.whatsapp}
        </a>
        <Link
          href={bookHref}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white/10"
        >
          {t.book}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
