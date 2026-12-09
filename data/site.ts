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
  url: string;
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
    slug: "rossotti-arquitectura",
    title: "Emiliano Gabriel Rossotti",
    url: "https://rossottiarquitectura.com.ar/",
    featured: true,
    category: "Sitio web · Arquitectura y BIM",
    label: "Sitio profesional",
    summary:
      "Sitio profesional para un arquitecto y asesor BIM, con visor 3D de proyectos y panel de autogestión.",
    description:
      "Sitio web profesional para Emiliano Gabriel Rossotti, arquitecto y asesor BIM. Incluye un visor 3D para recorrer sus proyectos y un panel administrativo para que él mismo cargue y actualice su portfolio.",
    highlights: [
      "Visor 3D de proyectos",
      "Panel de autogestión",
      "Portfolio BIM",
    ],
    images: [
      "/projects/bim-3d-5d/escritorio.jpg",
      "/projects/bim-3d-5d/monitor.jpg",
    ],
    tint: "from-[#3a2230] via-[#241620] to-[#120a0f]",
    whatsappName: "el sitio de Rossotti Arquitectura",
  },
  {
    slug: "taller-dior",
    title: "Diorella Fortunati",
    url: "https://tallerdior.com/",
    featured: true,
    category: "Landing page · Arquitectura y paisaje",
    label: "Landing page",
    summary:
      "Landing page para un taller de arquitectura y paisaje, con una estética cuidada que pone el foco en sus proyectos.",
    description:
      "Landing page para Diorella Fortunati, taller de arquitectura y paisaje. Presenta su enfoque, sus servicios y sus proyectos con un diseño editorial y sereno, pensado para que nuevos clientes la contacten.",
    highlights: [
      "Obras construidas",
      "Recorridos por tipo de proyecto",
      "Consulta por WhatsApp",
    ],
    images: [
      "/projects/taller-dior/caminos.jpg",
      "/projects/taller-dior/obras.jpg",
    ],
    tint: "from-[#2b2a1f] via-[#191812] to-[#0c0c08]",
    whatsappName: "la landing de Taller Dior",
  },
  {
    slug: "terromadas",
    title: "Terromadas",
    url: "https://terromadasviajes.com/",
    featured: true,
    category: "Sitio web · Viajes y turismo",
    label: "Sitio con panel",
    summary:
      "Sitio web propio para una agencia de viajes, con panel de administración para cargar sus paquetes.",
    description:
      "Sitio web para Terromadas, agencia de viajes y turismo. Funciona junto a la plataforma de reservas que ya usaba la agencia y suma un panel de administración para que ella misma publique y actualice sus paquetes.",
    highlights: [
      "Paquetes por destino",
      "Sección de viajes de 15",
      "Cotización por WhatsApp",
    ],
    images: [
      "/projects/terromadas/mockup.jpg",
      "/projects/terromadas/home.jpg",
    ],
    tint: "from-[#1f2b24] via-[#131a16] to-[#080c0a]",
    whatsappName: "el sitio de Terromadas",
  },
  {
    slug: "nuevas-formas-de",
    title: "Nuevas Formas De...",
    url: "https://www.nuevasformasde.com.ar/",
    category: "Landing page · Contenido",
    label: "Panel de contenido",
    summary:
      "Landing page para un proyecto comunicativo con entrevistas que el cliente actualiza por su cuenta.",
    description:
      "Landing page para Nuevas Formas De..., un proyecto comunicativo de Emiliano Gabriel Rossotti donde se publican entrevistas. El contenido se autogestiona, así que el cliente suma entrevistas nuevas sin depender de un desarrollador.",
    highlights: [
      "Sección de entrevistas",
      "Contenido autogestionable",
      "Diseño editorial",
    ],
    images: [
      "/projects/portal-comunicativo/sofa.jpg",
      "/projects/portal-comunicativo/laptop.jpg",
    ],
    tint: "from-[#262626] via-[#151515] to-[#0a0a0a]",
    whatsappName: "Nuevas Formas De",
  },
  {
    slug: "nativa-interiores",
    title: "Nativa Interiores",
    url: "https://interiores-studio.vercel.app/",
    category: "Landing page · Diseño de interiores",
    label: "Landing page",
    summary:
      "Landing page para un estudio de diseño de interiores, pensada para mostrar ambientes y captar consultas.",
    description:
      "Landing page para Nativa Interiores, estudio de diseño de interiores. Muestra el estilo del estudio, sus servicios y sus ambientes, con llamadas a la acción para pedir una consulta.",
    highlights: [
      "Playlist de espacios",
      "Servicios del estudio",
      "Agenda de visitas",
    ],
    images: [
      "/projects/nativa-interiores/hogar.jpg",
      "/projects/nativa-interiores/playlist.jpg",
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
      "Sitio web para un hotel y spa frente al mar, pensado para transmitir la experiencia y generar reservas.",
    description:
      "Sitio web para Alba Hotel & Spa, un refugio frente al mar. Presenta habitaciones, spa y servicios con una estética cálida y luminosa, orientada a que el visitante reserve.",
    highlights: [
      "Habitaciones y spa",
      "Estética cálida y luminosa",
      "Enfoque en reservas",
    ],
    images: [
      "/projects/alba-hotel/notebook.jpg",
      "/projects/alba-hotel/mobile.jpg",
    ],
    tint: "from-[#1e2a33] via-[#121a20] to-[#080c10]",
    whatsappName: "Alba Hotel & Spa",
  },
  {
    slug: "balance-contadores",
    title: "Balance",
    url: "https://balance-contadores-landing.vercel.app/",
    category: "Landing page · Estudio contable",
    label: "Landing page",
    summary:
      "Landing page para un estudio contable, clara y confiable, enfocada en que el cliente pida asesoramiento.",
    description:
      "Landing page para Balance, estudio contable. Explica sus servicios de forma simple, transmite confianza y lleva al visitante a pedir asesoramiento.",
    highlights: [
      "Servicios explicados simple",
      "Imagen confiable",
      "Llamadas a la acción claras",
    ],
    images: [
      "/projects/balance-contadores/notebook.jpg",
      "/projects/balance-contadores/mobile.jpg",
    ],
    tint: "from-[#222a2a] via-[#141818] to-[#0a0c0c]",
    whatsappName: "Balance, el estudio contable",
  },
  {
    slug: "surf-trips",
    title: "Surf Trips",
    url: "https://surftrips-green.vercel.app/",
    category: "Landing page · Viajes de surf",
    label: "Landing page",
    summary:
      "Landing page para viajes de surf, con destinos y formulario de consulta.",
    description:
      "Landing page para Surf Trips, viajes de surf. Muestra los destinos disponibles y suma un formulario para que los interesados consulten por su próximo viaje.",
    highlights: [
      "Destinos de surf",
      "Formulario de consulta",
      "Estética playera",
    ],
    images: [
      "/projects/surf-trips/inicio.jpg",
      "/projects/surf-trips/destinos.jpg",
      "/projects/surf-trips/formulario.jpg",
    ],
    tint: "from-[#1b2c33] via-[#111b20] to-[#080d10]",
    whatsappName: "Surf Trips",
  },
];
