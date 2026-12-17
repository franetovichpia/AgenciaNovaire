import type { Locale } from "@/i18n/config";

import { projectTextEn } from "./projects.en";
import { projectTextPt } from "./projects.pt";

/** Lo que cambia según el idioma. */
export type ProjectText = {
  category: string;
  label: string;
  summary: string;
  description: string;
  highlights: string[];
  /** Cómo se nombra el proyecto en el mensaje de WhatsApp ("Quiero un proyecto como …"). */
  whatsappName: string;
};

/** Lo que es igual en los tres idiomas. */
type ProjectBase = {
  slug: string;
  title: string;
  /** Link al sitio publicado. Si no hay, no se muestra "Visitar sitio". */
  url?: string;
  featured?: boolean;
  images: string[];
  tint: string;
};

export type Project = ProjectBase & ProjectText;

// El orden de esta lista es el orden en la sección Proyectos.
const projectBases: ProjectBase[] = [
  {
    slug: "rossotti-arquitectura",
    title: "Rossotti Arquitectura",
    url: "https://rossottiarquitectura.com.ar/",
    images: [
      "/projects/rossotti-arquitectura/inicio.jpg",
      "/projects/rossotti-arquitectura/visor-3d.jpg",
      "/projects/rossotti-arquitectura/materiales.jpg",
      "/projects/rossotti-arquitectura/panel.jpg",
    ],
    tint: "from-[#0b2236] via-[#081a2a] to-[#050f18]",
  },
  {
    slug: "taller-dior",
    title: "Diorella Fortunati",
    url: "https://tallerdior.com/",
    images: [
      "/projects/taller-dior/portada.jpg",
      "/projects/taller-dior/obras.jpg",
      "/projects/taller-dior/caminos.jpg",
    ],
    tint: "from-[#1c2a22] via-[#121a15] to-[#0a0f0c]",
  },
  {
    slug: "nuevas-formas-de",
    title: "Nuevas Formas De...",
    url: "https://www.nuevasformasde.com.ar/",
    images: [
      "/projects/nuevas-formas-de/inicio.jpg",
      "/projects/nuevas-formas-de/eventos.jpg",
    ],
    tint: "from-[#0b3550] via-[#0a2436] to-[#06141e]",
  },
  {
    slug: "terromadas",
    title: "Terromadas",
    url: "https://terromadasviajes.com/",
    images: [
      "/projects/terromadas/inicio.jpg",
      "/projects/terromadas/paquetes.jpg",
      "/projects/terromadas/viajes-de-15.jpg",
      "/projects/terromadas/mobile.jpg",
    ],
    tint: "from-[#3a1714] via-[#24100e] to-[#120807]",
  },
  {
    slug: "balance-contadores",
    title: "Balance",
    url: "https://balance-contadores-landing.vercel.app/",
    images: [
      "/projects/balance-contadores/notebook.jpg",
      "/projects/balance-contadores/mobile.jpg",
    ],
    tint: "from-[#0b2a3a] via-[#081c27] to-[#041018]",
  },
  {
    slug: "surftrips",
    title: "Surf Trips",
    url: "https://surftrips-green.vercel.app/",
    images: [
      "/projects/surftrips/portada.jpg",
      "/projects/surftrips/destinos.jpg",
    ],
    tint: "from-[#1b2c33] via-[#111b20] to-[#080d10]",
  },
  {
    slug: "alba-hotel",
    title: "Alba Hotel & Spa",
    url: "https://hotel-web-one-woad.vercel.app/",
    images: [
      "/projects/alba-hotel/notebook.jpg",
      "/projects/alba-hotel/mobile.jpg",
    ],
    tint: "from-[#1e2a33] via-[#121a20] to-[#080c10]",
  },
  {
    slug: "nativa-interiores",
    title: "Nativa Interiores",
    url: "https://interiores-studio.vercel.app/",
    images: [
      "/projects/nativa-interiores/hogar.jpg",
      "/projects/nativa-interiores/playlist.jpg",
      "/projects/nativa-interiores/mobile.jpg",
    ],
    tint: "from-[#33281e] via-[#1f1812] to-[#0f0b08]",
  },
  {
    slug: "arqstudio",
    title: "ArqStudio",
    url: "https://arq-studio-one.vercel.app/",
    images: [
      "/projects/arqstudio/notebook.jpg",
      "/projects/arqstudio/mobile.jpg",
    ],
    tint: "from-[#2d2622] via-[#171514] to-[#0d0c0b]",
  },
];

const projectTextEs: Record<string, ProjectText> = {
  "rossotti-arquitectura": {
    category:
      "Sitio web · Arquitectura y BIM",
    label:
      "Sitio con visor 3D",
    summary:
      "Sitio profesional para un arquitecto y consultor BIM, con visor 3D de modelos IFC y panel de administración propio.",
    description:
      "Sitio web para Emiliano Gabriel Rossotti, arquitecto y consultor en proyectos integrativos. La portada guía al visitante con dos caminos (proyecto privado o integrativo), y la sección Dimensión 3D muestra sus modelos BIM en el navegador: se pueden recorrer en modo paseo, transparentar u ocultar materiales y filtrar por elementos como muros, losas o escaleras. Incluye un panel de administración para que él mismo publique proyectos, suba modelos, configure materiales y comparta el avance con sus clientes.",
    highlights: [
      "Visor 3D de modelos BIM",
      "Panel de administración",
      "Caminos según el tipo de proyecto",
    ],
    whatsappName: "un sitio con visor 3D como el de Rossotti Arquitectura",
  },
  "taller-dior": {
    category:
      "Sitio web · Arquitectura y paisaje",
    label:
      "Sitio web",
    summary:
      "Sitio para un taller de arquitectura y paisaje: editorial, sereno y con sus obras como protagonistas.",
    description:
      "Sitio web para Diorella Fortunati, taller de arquitectura y paisaje. La portada abre con una de sus obras frente a la laguna y la firma del taller en tipografía serif. Después propone dos caminos según lo que imagina el visitante, «Mi casa» o «Mi inversión», cada uno con consulta directa por WhatsApp, y muestra una selección de obras construidas con su historia y la mención en Revista Living.",
    highlights: [
      "Caminos «Mi casa» y «Mi inversión»",
      "Obras construidas",
      "Consulta por WhatsApp",
    ],
    whatsappName: "un sitio como el de Diorella Fortunati",
  },
  "nuevas-formas-de": {
    category:
      "Sitio web · Comunidad y eventos",
    label:
      "Sitio autogestionable",
    summary:
      "Sitio para una comunidad de proyectos integrativos, con calendario de eventos, entrevistas y contenido que se actualiza sin desarrollador.",
    description:
      "Sitio web para Nuevas Formas De..., el espacio comunitario impulsado por Emiliano Gabriel Rossotti. Presenta al equipo, las actividades y las entrevistas, y suma un calendario interactivo que separa los próximos encuentros de los eventos realizados, cada uno con fecha, lugar y detalle. El contenido se autogestiona, así que la comunidad publica eventos y entrevistas nuevas por su cuenta.",
    highlights: [
      "Calendario de eventos",
      "Entrevistas autogestionables",
      "Acceso para miembros",
    ],
    whatsappName: "un sitio como el de Nuevas Formas De",
  },
  "terromadas": {
    category:
      "Sitio web · Agencia de turismo",
    label:
      "Sitio con panel",
    summary:
      "Sitio para una agencia de viajes con paquetes por destino, viajes de 15 y cotización por WhatsApp, que la agencia actualiza sola.",
    description:
      "Sitio web para Terromadas, agencia de viajes y turismo. La portada invita a «Viajá. Explorá. Disfrutá» y suma un cotizador rápido (destino, fecha y pasajeros) que arma la consulta por WhatsApp. Los paquetes se filtran por destino (Argentina, Brasil en bus, Brasil aéreo, Caribe, salidas grupales) con precio y detalle, hay una sección especial de viajes de 15 con itinerarios descargables, y la agencia carga y actualiza sus paquetes desde un panel de administración.",
    highlights: [
      "Cotizador por WhatsApp",
      "Paquetes filtrables por destino",
      "Panel para cargar paquetes",
    ],
    whatsappName: "un sitio como el de Terromadas",
  },
  "balance-contadores": {
    category:
      "Landing page · Estudio contable",
    label:
      "Landing page",
    summary:
      "Landing para un estudio contable que explica impuestos, sueldos y balances en simple, con una ilustración 3D animada.",
    description:
      "Landing page para Balance, estudio contable para emprendedores, pymes y profesionales. Abre con el mensaje «Tus números en orden. Tu negocio, creciendo.» junto a un gráfico 3D animado con monedas e indicadores como IVA, monotributo y sueldos. Explica los servicios sin tecnicismos y lleva al visitante a agendar una consulta en un clic.",
    highlights: [
      "Ilustración 3D animada",
      "Servicios explicados en simple",
      "Agenda de consultas",
    ],
    whatsappName: "una landing como la de Balance, el estudio contable",
  },
  "surftrips": {
    category:
      "Landing page · Viajes de surf",
    label:
      "Landing page",
    summary:
      "Landing para viajes de surf en grupo, con destinos que se filtran por nivel y consulta directa.",
    description:
      "Landing page para Surf Trips, viajes de surf en grupo. Abre con el mar a pantalla completa y el mensaje «Tu próxima ola está más lejos de lo que pensás», y lleva a una sección de destinos (Bali, Sri Lanka, Costa atlántica de Europa y más) que se filtra por nivel: principiante, intermedio o avanzado. Cada destino muestra temporada, duración y precio, con consulta a un clic.",
    highlights: [
      "Destinos filtrables por nivel",
      "Portada con el mar a pantalla completa",
      "Consulta a un clic",
    ],
    whatsappName: "una landing como la de Surf Trips",
  },
  "alba-hotel": {
    category:
      "Sitio web · Hotelería",
    label:
      "Sitio web",
    summary:
      "Sitio para un hotel y spa frente al mar, con la vista al agua como protagonista y foco en la reserva.",
    description:
      "Sitio web para Alba Hotel & Spa, un refugio frente al mar. La portada abre con la vista al agua y el logo del hotel en una tipografía elegante, y desde el primer momento ofrece reservar o ver las habitaciones. Una estética sobria y luminosa, pensada para transmitir la experiencia antes de llegar.",
    highlights: [
      "Portada con vista al mar",
      "Reserva a un clic",
      "Estética sobria y luminosa",
    ],
    whatsappName: "Alba Hotel & Spa",
  },
  "nativa-interiores": {
    category:
      "Sitio web · Diseño de interiores",
    label:
      "Sitio web",
    summary:
      "Sitio para un estudio de interiores con una portada animada y una «playlist de espacios» para recorrer sus proyectos.",
    description:
      "Sitio web para Nativa Interiores, estudio de diseño de interiores. Abre con una portada animada que arma la palabra «hogar» con fotos de ambientes, y presenta los proyectos como una playlist: cada espacio se elige de una lista y se reproduce con su foto, ubicación y metros. Incluye servicios del estudio y un botón para agendar una visita.",
    highlights: [
      "Portada animada",
      "Playlist de espacios",
      "Agenda de visitas",
    ],
    whatsappName: "Nativa Interiores",
  },
  "arqstudio": {
    category:
      "Sitio web · Estudio de arquitectura",
    label:
      "Sitio web",
    summary:
      "Sitio para un estudio de arquitectura: obra a pantalla completa, tipografía editorial y un camino directo para iniciar un proyecto.",
    description:
      "Sitio web para un estudio de arquitectura con una estética oscura y editorial. La fotografía de obra ocupa toda la pantalla, los títulos en serif le dan un tono sereno y premium, y dos llamadas a la acción claras (iniciar proyecto y ver obras) llevan al visitante a consultar. Pensado para que el estudio muestre su trabajo con la misma calidad con la que construye.",
    highlights: [
      "Obra a pantalla completa",
      "Tipografía editorial",
      "Pensado para captar proyectos",
    ],
    whatsappName: "un sitio para mi estudio de arquitectura como ArqStudio",
  },
};

const projectTexts: Record<Locale, Record<string, ProjectText>> = {
  es: projectTextEs,
  en: projectTextEn,
  pt: projectTextPt,
};

/** Proyectos con los textos del idioma pedido. */
export function getProjects(locale: Locale): Project[] {
  return projectBases.map((base) => ({
    ...base,
    ...projectTexts[locale][base.slug],
  }));
}
