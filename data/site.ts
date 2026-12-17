export const siteConfig = {
  name: "Novaire",
  description:
    "Diseñamos páginas web, sistemas de gestión y aplicaciones digitales para empresas y emprendimientos.",
  email: "designnovaire@gmail.com",
  whatsapp: "https://wa.me/541121542210",
  instagram: "https://www.instagram.com/studionovaire?igsh=d3g2bWQzZXV0aGJi&utm_source=qr",
  linkedin: "#",
};

export const navigation = [
  {
    name: "Soluciones",
    href: "/#solutions",
  },
  {
    name: "Servicios",
    href: "/#services",
  },
  {
    name: "Proyectos",
    href: "/#projects",
  },
  {
    name: "Nosotros",
    href: "/#about",
  },
  {
    name: "Preguntas",
    href: "/#faq",
  },
  {
    name: "Agendar",
    href: "/agendar",
  },
];

export type Project = {
  slug: string;
  title: string;
  /** Link al sitio publicado. Si no hay, no se muestra "Visitar sitio". */
  url?: string;
  featured?: boolean;
  category: string;
  label: string;
  summary: string;
  description: string;
  highlights: string[];
  images: string[];
  tint: string;
  whatsappName: string;
};

export const projects: Project[] = [
  {
    slug: "arqstudio",
    title: "ArqStudio",
    category: "Sitio web · Estudio de arquitectura",
    label: "Sitio web",
    summary:
      "Sitio para un estudio de arquitectura: obra a pantalla completa, tipografía editorial y un camino directo para iniciar un proyecto.",
    description:
      "Sitio web para un estudio de arquitectura con una estética oscura y editorial. La fotografía de obra ocupa toda la pantalla, los títulos en serif le dan un tono sereno y premium, y dos llamadas a la acción claras (iniciar proyecto y ver obras) llevan al visitante a consultar. Pensado para que el estudio muestre su trabajo con la misma calidad con la que construye.",
    highlights: [
      "Obra a pantalla completa",
      "Tipografía editorial",
      "Pensado para captar proyectos",
    ],
    images: [
      "/projects/arqstudio/notebook.jpg",
      "/projects/arqstudio/mobile.jpg",
    ],
    tint: "from-[#2d2622] via-[#171514] to-[#0d0c0b]",
    whatsappName: "un sitio para mi estudio de arquitectura como ArqStudio",
  },
  {
    slug: "nativa-interiores",
    title: "Nativa Interiores",
    url: "https://interiores-studio.vercel.app/",
    category: "Sitio web · Diseño de interiores",
    label: "Sitio web",
    summary:
      "Sitio para un estudio de interiores con una portada animada y una «playlist de espacios» para recorrer sus proyectos.",
    description:
      "Sitio web para Nativa Interiores, estudio de diseño de interiores. Abre con una portada animada que arma la palabra «hogar» con fotos de ambientes, y presenta los proyectos como una playlist: cada espacio se elige de una lista y se reproduce con su foto, ubicación y metros. Incluye servicios del estudio y un botón para agendar una visita.",
    highlights: [
      "Portada animada",
      "Playlist de espacios",
      "Agenda de visitas",
    ],
    images: [
      "/projects/nativa-interiores/hogar.jpg",
      "/projects/nativa-interiores/playlist.jpg",
      "/projects/nativa-interiores/mobile.jpg",
    ],
    tint: "from-[#33281e] via-[#1f1812] to-[#0f0b08]",
    whatsappName: "Nativa Interiores",
  },
  {
    slug: "alba-hotel",
    title: "Alba Hotel & Spa",
    url: "https://hotel-web-one-woad.vercel.app/",
    category: "Sitio web · Hotelería",
    label: "Sitio web",
    summary:
      "Sitio para un hotel y spa frente al mar, con la vista al agua como protagonista y foco en la reserva.",
    description:
      "Sitio web para Alba Hotel & Spa, un refugio frente al mar. La portada abre con la vista al agua y el logo del hotel en una tipografía elegante, y desde el primer momento ofrece reservar o ver las habitaciones. Una estética sobria y luminosa, pensada para transmitir la experiencia antes de llegar.",
    highlights: [
      "Portada con vista al mar",
      "Reserva a un clic",
      "Estética sobria y luminosa",
    ],
    images: [
      "/projects/alba-hotel/notebook.jpg",
      "/projects/alba-hotel/mobile.jpg",
    ],
    tint: "from-[#1e2a33] via-[#121a20] to-[#080c10]",
    whatsappName: "Alba Hotel & Spa",
  },
];
