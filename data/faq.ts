import type { Locale } from "@/i18n/config";

export type FaqItem = { question: string; answer: string };

const questionsEs: FaqItem[] = [
  {
    question: "¿Qué es Novaire Studio?",
    answer:
      "Novaire Studio es un estudio de diseño y desarrollo web de Argentina. Hace páginas web a medida, tiendas online, sistemas de gestión, reservas de turnos online y automatizaciones para profesionales y empresas.",
  },
  {
    question: "¿Para qué rubros trabajan?",
    answer:
      "Para arquitectos, inmobiliarias, turismo y agencias de viajes, centros de estética, academias y cursos, y concesionarias de autos. También trabajamos con otros profesionales y emprendimientos.",
  },
  {
    question: "¿La primera reunión tiene costo?",
    answer:
      "No. La primera reunión es gratuita, dura 30 minutos y no tiene compromiso. Se agenda desde la página de reuniones del sitio.",
  },
  {
    question: "¿Cuánto tarda un proyecto?",
    answer:
      "Depende del alcance. Una landing page puede desarrollarse en pocas semanas, mientras que un sistema de gestión o una aplicación requiere más tiempo de análisis, diseño y desarrollo.",
  },
  {
    question: "¿Trabajan con proyectos personalizados?",
    answer:
      "Sí. Cada propuesta se adapta a las necesidades, objetivos y presupuesto del proyecto. No utilizamos una única solución para todos los negocios.",
  },
  {
    question: "¿Puedo solicitar solo diseño o solo desarrollo?",
    answer:
      "Sí. Podemos trabajar en el proceso completo o participar únicamente en una etapa específica, según lo que necesite el proyecto.",
  },
  {
    question: "¿Incluyen diseño responsive?",
    answer:
      "Sí. Todos los sitios y sistemas se diseñan para funcionar correctamente en computadoras, tablets y dispositivos móviles.",
  },
  {
    question: "¿Ofrecen mantenimiento?",
    answer:
      "Sí. Podemos acordar soporte, mejoras, actualizaciones y mantenimiento luego de la entrega inicial.",
  },
  {
    question: "¿Trabajan con clientes de otras ciudades o del exterior?",
    answer:
      "Sí. Todo el proceso puede hacerse online, desde la primera reunión por videollamada hasta la publicación del sitio, así que trabajamos con clientes de todo el país y del exterior.",
  },
  {
    question: "¿Cómo se inicia un proyecto?",
    answer:
      "El primer paso es una conversación para conocer la idea. Luego preparamos una propuesta con alcance, etapas, tiempos y presupuesto.",
  },
];

const questionsEn: FaqItem[] = [
  {
    question: "What is Novaire Studio?",
    answer:
      "Novaire Studio is a web design and development studio based in Argentina. It builds custom websites, online stores, management systems, online booking and automations for professionals and businesses.",
  },
  {
    question: "Which industries do you work with?",
    answer:
      "Architects, real estate agencies, tourism and travel agencies, beauty and aesthetic clinics, schools and courses, and car dealerships. We also work with other professionals and entrepreneurs.",
  },
  {
    question: "Is the first meeting free?",
    answer:
      "Yes. The first meeting is free, lasts 30 minutes and comes with no commitment. You can book it from the meetings page on this site.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on the scope. A landing page can be built in a few weeks, while a management system or an app needs more time for analysis, design and development.",
  },
  {
    question: "Do you work on custom projects?",
    answer:
      "Yes. Every proposal is tailored to the project's needs, goals and budget. We don't use one solution for every business.",
  },
  {
    question: "Can I ask for just design or just development?",
    answer:
      "Yes. We can handle the whole process or take part in a specific stage only, depending on what the project needs.",
  },
  {
    question: "Are your designs responsive?",
    answer:
      "Yes. Every website and system is designed to work properly on computers, tablets and mobile devices.",
  },
  {
    question: "Do you offer maintenance?",
    answer:
      "Yes. We can agree on support, improvements, updates and maintenance after the initial delivery.",
  },
  {
    question: "Do you work with clients in other cities or abroad?",
    answer:
      "Yes. The whole process can be done online, from the first video call to launching the site, so we work with clients all over Argentina and abroad.",
  },
  {
    question: "How does a project start?",
    answer:
      "The first step is a conversation to understand your idea. Then we prepare a proposal with scope, stages, timeline and budget.",
  },
];

const questionsPt: FaqItem[] = [
  {
    question: "O que é a Novaire Studio?",
    answer:
      "A Novaire Studio é um estúdio de design e desenvolvimento web da Argentina. Cria sites sob medida, lojas virtuais, sistemas de gestão, agendamento online e automações para profissionais e empresas.",
  },
  {
    question: "Com quais segmentos vocês trabalham?",
    answer:
      "Arquitetos, imobiliárias, turismo e agências de viagens, clínicas de estética, escolas e cursos, e concessionárias de veículos. Também trabalhamos com outros profissionais e empreendedores.",
  },
  {
    question: "A primeira reunião tem custo?",
    answer:
      "Não. A primeira reunião é gratuita, dura 30 minutos e não tem compromisso. Ela é agendada na página de reuniões do site.",
  },
  {
    question: "Quanto tempo leva um projeto?",
    answer:
      "Depende do escopo. Uma landing page pode ficar pronta em poucas semanas, enquanto um sistema de gestão ou um aplicativo exige mais tempo de análise, design e desenvolvimento.",
  },
  {
    question: "Vocês fazem projetos personalizados?",
    answer:
      "Sim. Cada proposta se adapta às necessidades, aos objetivos e ao orçamento do projeto. Não usamos uma solução única para todos os negócios.",
  },
  {
    question: "Posso contratar só o design ou só o desenvolvimento?",
    answer:
      "Sim. Podemos cuidar do processo completo ou participar apenas de uma etapa específica, conforme o que o projeto precisar.",
  },
  {
    question: "Os sites são responsivos?",
    answer:
      "Sim. Todos os sites e sistemas são criados para funcionar bem em computadores, tablets e celulares.",
  },
  {
    question: "Vocês oferecem manutenção?",
    answer:
      "Sim. Podemos combinar suporte, melhorias, atualizações e manutenção depois da entrega inicial.",
  },
  {
    question: "Vocês trabalham com clientes de outras cidades ou do exterior?",
    answer:
      "Sim. Todo o processo pode ser feito online, da primeira reunião por videochamada até a publicação do site, então trabalhamos com clientes de toda a Argentina e do exterior.",
  },
  {
    question: "Como começa um projeto?",
    answer:
      "O primeiro passo é uma conversa para conhecer a ideia. Depois preparamos uma proposta com escopo, etapas, prazos e orçamento.",
  },
];

const questionsByLocale: Record<Locale, FaqItem[]> = {
  es: questionsEs,
  en: questionsEn,
  pt: questionsPt,
};

export function getFaq(locale: Locale): FaqItem[] {
  return questionsByLocale[locale];
}
