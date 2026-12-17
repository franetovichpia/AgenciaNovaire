"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";

import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { ProjectModal } from "@/components/projects/project-modal";
import type { Project } from "@/data/projects";
import { fill } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";

type ProjectsT = Dictionary["projects"];

const AUTOPLAY_MS = 5500;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function Projects({
  t,
  modal,
  projects: allProjects,
}: {
  t: ProjectsT;
  modal: Dictionary["modal"];
  projects: Project[];
}) {
  // Destacados primero, después el resto en el orden de data/projects.ts.
  const projects = [
    ...allProjects.filter((project) => project.featured),
    ...allProjects.filter((project) => !project.featured),
  ];

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);

  // Avanza solo mientras nadie está mirando una card ni el modal está abierto.
  useEffect(() => {
    if (paused || openProject || projects.length < 2) return;
    const id = window.setTimeout(
      () => setActive((current) => (current + 1) % projects.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(id);
  }, [active, paused, openProject, projects.length]);

  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      className="card-section bg-background py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                {t.eyebrow} · {pad(projects.length)}
              </span>
              <h2 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl">
                {t.title} <span className="italic">{t.titleAccent}</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              {t.body}{" "}
              <span className="hidden lg:inline">{t.hintDesktop}</span>
              <span className="lg:hidden">{t.hintMobile}</span>
            </p>
          </div>
        </Reveal>

        {/* Escritorio: acordeón de cards que se expanden */}
        <Reveal>
          <div
            className="mt-12 hidden h-[600px] gap-3 lg:flex"
            onMouseLeave={() => setPaused(false)}
          >
            {projects.map((project, index) => (
              <DesktopCard
                key={project.slug}
                project={project}
                index={index}
                isActive={index === active}
                total={projects.length}
                paused={paused}
                t={t}
                onActivate={() => {
                  setActive(index);
                  setPaused(true);
                }}
                onOpen={() => setOpenProject(project)}
              />
            ))}
          </div>
        </Reveal>

        {/* Celular y tablet: carrusel con scroll */}
        <MobileCarousel projects={projects} onOpen={setOpenProject} t={t} />
      </Container>

      <ProjectModal
        project={openProject}
        onClose={() => setOpenProject(null)}
        t={modal}
      />
    </section>
  );
}

function DesktopCard({
  project,
  index,
  isActive,
  total,
  paused,
  t,
  onActivate,
  onOpen,
}: {
  project: Project;
  index: number;
  isActive: boolean;
  total: number;
  t: ProjectsT;
  paused: boolean;
  onActivate: () => void;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!isActive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setTilt({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  }

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={fill(isActive ? t.open : t.show, { title: project.title })}
      aria-expanded={isActive}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={() => (isActive ? onOpen() : onActivate())}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (isActive) onOpen();
          else onActivate();
        }
      }}
      className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-[1.75rem] bg-[#0a0a0a] text-white outline-none ring-offset-4 ring-offset-background transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:ring-2 focus-visible:ring-foreground`}
      // Con muchos proyectos, la card abierta crece más para que el mockup se luzca.
      style={{ flexBasis: 0, flexGrow: isActive ? Math.max(5, total) : 1 }}
    >
      {/* Imagen con zoom lento y leve paralaje según el mouse */}
      <div
        className="absolute inset-[-4%] transition-transform duration-[900ms] ease-out"
        style={{
          transform: isActive
            ? `translate3d(${tilt.x * -12}px, ${tilt.y * -10}px, 0) scale(1.04)`
            : "scale(1.12)",
        }}
      >
        {project.images[0] ? (
          <Image
            src={project.images[0]}
            alt={fill(t.mockupOf, { title: project.title })}
            fill
            sizes="(min-width:1024px) 60vw, 100vw"
            className={`object-cover transition duration-700 ${
              isActive ? "grayscale-0" : "grayscale-[60%] brightness-75"
            }`}
          />
        ) : (
          <div className={`h-full w-full bg-gradient-to-br ${project.tint}`} />
        )}
      </div>

      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isActive
            ? "bg-gradient-to-t from-black/85 via-black/25 to-black/10"
            : "bg-black/45"
        }`}
      />

      {/* Card cerrada: número y nombre en vertical */}
      <div
        className={`absolute inset-x-0 bottom-0 top-0 flex flex-col items-center justify-between py-7 transition-opacity duration-300 ${
          isActive ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
        }`}
      >
        <span className="text-xs tracking-[0.2em] text-white/70">
          {pad(index + 1)}
        </span>
        <span className="vertical-word whitespace-nowrap font-display text-2xl italic">
          {project.title}
        </span>
        <Plus className="h-4 w-4 text-white/70" />
      </div>

      {/* Card abierta: info completa */}
      <AnimatePresence>
        {isActive ? (
          <motion.div
            key="info"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.6 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="absolute inset-x-0 bottom-0 p-8 xl:p-10"
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/70">
              <span>{pad(index + 1)}</span>
              <span className="h-px w-8 bg-white/40" />
              <span>{project.category}</span>
            </div>

            <h3 className="mt-4 max-w-xl font-display text-4xl font-normal leading-[1.02] tracking-[-0.03em] xl:text-5xl">
              {project.title}
            </h3>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
              {project.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpen();
                }}
                className="rounded-full bg-[#f7f6f2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0a0a0a] transition hover:bg-white"
              >
                {t.view}
              </button>

              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white/10"
                >
                  {t.visit}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>

            {/* Barra de avance del autoplay */}
            <div className="mt-8 h-px w-full overflow-hidden bg-white/15">
              <div
                key={`${project.slug}-${paused}`}
                className="h-full origin-left bg-white/80"
                style={{
                  animation: paused
                    ? "none"
                    : `project-progress ${AUTOPLAY_MS}ms linear forwards`,
                  transform: paused ? "scaleX(1)" : undefined,
                }}
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MobileCarousel({
  projects,
  onOpen,
  t,
}: {
  projects: Project[];
  onOpen: (project: Project) => void;
  t: ProjectsT;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 16;
    setCurrent(Math.round(track.scrollLeft / step));
  }

  return (
    <div className="mt-10 lg:hidden">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="w-[82%] shrink-0 snap-center sm:w-[60%]"
          >
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={fill(t.open, { title: project.title })}
              className={`relative block aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#0a0a0a] transition duration-500 ${
                index === current ? "scale-100" : "scale-[0.94] opacity-70"
              }`}
            >
              {project.images[0] ? (
                <Image
                  src={project.images[0]}
                  alt={fill(t.mockupOf, { title: project.title })}
                  fill
                  sizes="(min-width:640px) 60vw, 82vw"
                  className="object-cover"
                />
              ) : null}
              <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[0.65rem] tracking-[0.2em] text-white backdrop-blur-md">
                {pad(index + 1)}
              </span>
            </button>

            <p className="mt-5 text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-3xl font-normal tracking-[-0.03em]">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.16em]">
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="underline underline-offset-4"
              >
                {t.view}
              </button>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted-foreground"
                >
                  {t.visit} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-1.5">
        {projects.map((project, index) => (
          <span
            key={project.slug}
            className={`h-1 rounded-full transition-all duration-300 ${
              index === current ? "w-6 bg-foreground" : "w-1.5 bg-foreground/25"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
