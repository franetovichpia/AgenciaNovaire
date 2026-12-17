"use client";

import { motion } from "framer-motion";
import { CalendarCheck, MessageSquareText, SearchX, TimerReset } from "lucide-react";

import { Container } from "@/components/common/container";

import type { Dictionary } from "@/i18n/dictionaries/es";

// Un ícono por problema, en el mismo orden que t.problems.
const icons = [SearchX, MessageSquareText, TimerReset, CalendarCheck];

export function Needs({ t }: { t: Dictionary["needs"] }) {
  const problems = t.problems.map((text, index) => ({
    icon: icons[index] ?? SearchX,
    text,
  }));

  return (
    <section id="solutions" className="card-section card-ink relative py-16 text-white sm:py-24">
      <div className="pointer-events-none absolute -right-24 top-6 h-72 w-72 rounded-full bg-[#d9d3c4]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-[110px]" />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4, margin: "0px 0px -18% 0px" }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d9d3c4]">{t.eyebrow}</span>
            <h2 className="mt-5 max-w-xl font-display text-2xl text-white sm:text-3xl">
              {t.title} <span className="italic">{t.titleAccent}</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              {t.body}
            </p>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2">
            {problems.map(({ icon: Icon, text }, index) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.25 + index * 0.25 }}
                className="glass rounded-[1.75rem] p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9d3c4] text-black"><Icon className="h-5 w-5" /></span>
                <p className="mt-5 text-base leading-7 text-white">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </Container>
    </section>
  );
}
