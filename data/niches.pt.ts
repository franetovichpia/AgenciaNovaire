import type { Niche, Step } from "./niches";

export const stepsPt: Step[] = [
  {
    title: "Conversamos",
    text: "Uma reunião de 30 minutos, sem custo, para conhecer o seu negócio e o que você precisa.",
  },
  {
    title: "Desenhamos",
    text: "Montamos uma proposta visual com a sua identidade, antes de escrever uma linha de código.",
  },
  {
    title: "Desenvolvemos e publicamos",
    text: "Construímos o site, revisamos juntos e o deixamos no ar, pronto para receber contatos.",
  },
];

export const nichesPt: Niche[] = [
  {
    slug: "arquitectos",
    label: "Arquitetos",
    path: "/web-para-arquitectos",
    seoTitle: "Sites para Arquitetos e Escritórios de Arquitetura",
    seoDescription:
      "Sites para arquitetos e escritórios de arquitetura: portfólio de obras, galeria de projetos, formulário de contato e design adaptado ao celular.",
    eyebrow: "Novaire Studio · Web design para arquitetos",
    title: "O seu trabalho de arquitetura merece um site",
    accent: "à altura.",
    intro:
      "Sites para arquitetos e escritórios de arquitetura que querem apresentar seus projetos, transmitir confiança e conquistar novos contatos.",
    heroRatio: "4 / 5",
    heroImages: [
      {
        src: "/projects/bim-3d-5d/escritorio.jpg",
        alt: "Portfólio de um arquiteto com visualizador 3D em notebook e monitor",
        caption: "Portfólio com visualizador 3D",
      },
      {
        src: "/projects/landing-arquitecta/obra-ocampo.jpg",
        alt: "Site de obras de um ateliê de arquitetura no celular",
        caption: "Site de obras",
      },
    ],
    includesTitle: "O que inclui o seu site de arquitetura",
    includes: [
      {
        title: "Portfólio de obras",
        text: "Seus projetos apresentados com fotografias grandes e uma navegação simples.",
      },
      {
        title: "Galeria de imagens e renders",
        text: "Imagens, renders e percursos, inclusive visualizadores 3D quando o projeto pede.",
      },
      {
        title: "Apresentação do escritório",
        text: "Quem são, como trabalham e quais serviços oferecem, com uma identidade visual própria.",
      },
      {
        title: "Contatos e WhatsApp",
        text: "Formulário de contato e botão de WhatsApp para que os clientes escrevam na hora.",
      },
      {
        title: "Adaptado ao celular",
        text: "Fica bonito e funciona bem em qualquer tela, porque muitos contatos chegam pelo celular.",
      },
      {
        title: "Painel para administrar",
        text: "Opcionalmente, um painel para você cadastrar e editar seus projetos sem depender de ninguém.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Visualizador 3D",
        title: "Seus projetos, para percorrer na tela.",
        text: "Para um arquiteto, desenvolvemos um portfólio com visualizador e percurso 3D do modelo, filtros por elementos e um painel para administrar seus projetos. O cliente explora a obra pelo computador ou pelo tablet.",
        layout: "duo",
        images: [
          {
            src: "/projects/bim-3d-5d/monitor.jpg",
            alt: "Portfólio de arquitetura com visualizador 3D em monitor e tablet",
          },
          {
            src: "/projects/bim-3d-5d/escritorio.jpg",
            alt: "Site de um arquiteto com visualizador 3D em notebook e monitor",
          },
        ],
      },
      {
        eyebrow: "Site de obras",
        title: "Cada obra, contada com fotografias grandes.",
        text: "Para um ateliê de arquitetura e paisagismo, criamos um site em que cada obra tem sua própria apresentação, com imagens em tela cheia e um caminho direto para entrar em contato.",
        layout: "phones",
        images: [
          {
            src: "/projects/landing-arquitecta/inicio-taller.jpg",
            alt: "Página inicial do site de um ateliê de arquitetura",
            caption: "Início",
          },
          {
            src: "/projects/landing-arquitecta/obra-ocampo.jpg",
            alt: "Apresentação da obra Edificio Ocampo",
            caption: "Obras construídas",
          },
          {
            src: "/projects/landing-arquitecta/obra-laguna.jpg",
            alt: "Apresentação da obra Casa Laguna",
            caption: "Cada obra, uma história",
          },
          {
            src: "/projects/landing-arquitecta/imaginando.jpg",
            alt: "Seção para iniciar um contato: casa própria ou projeto de investimento",
            caption: "Um primeiro passo para entrar em contato",
          },
        ],
      },
    ],
    steps: stepsPt,
    faq: [
      {
        question: "Posso mostrar meus projetos em 3D?",
        answer:
          "Sim. Já desenvolvemos visualizadores e percursos 3D para o portfólio de um arquiteto, além de galerias de imagens e renders.",
      },
      {
        question: "Vou poder cadastrar meus próprios projetos?",
        answer:
          "Se você precisar, incluímos um painel de administração para você adicionar e editar obras por conta própria.",
      },
      {
        question: "Quanto tempo leva um site para um escritório de arquitetura?",
        answer:
          "Um site de apresentação pode ficar pronto em poucas semanas. Se incluir painel ou visualizador 3D, o prazo é definido na proposta.",
      },
    ],
    whatsappText: "Olá! Quero um site para o meu escritório de arquitetura.",
  },
  {
    slug: "inmobiliarias",
    label: "Imobiliárias",
    path: "/web-para-inmobiliarias",
    seoTitle: "Sites para Imobiliárias",
    seoDescription:
      "Sites para imobiliárias e empreendimentos: catálogo de imóveis, páginas com fotos, formulário de contato e atendimento direto pelo WhatsApp.",
    eyebrow: "Novaire Studio · Web design para imobiliárias",
    title: "Seus imóveis merecem ser mostrados",
    accent: "como eles são.",
    intro:
      "Sites para imobiliárias e empreendimentos que apresentam cada imóvel com clareza, geram confiança e transformam visitas em contatos.",
    heroRatio: "4 / 5",
    heroImages: [
      {
        src: "/projects/inmobiliaria-demo/laptop-tablet.jpg",
        alt: "Demo de site imobiliário com busca e página de imóvel",
        caption: "Demo · Busca e imóveis",
      },
    ],
    includesTitle: "O que inclui o seu site imobiliário",
    includes: [
      {
        title: "Catálogo de imóveis",
        text: "Uma lista organizada, com filtros simples por tipo, região e operação.",
      },
      {
        title: "Páginas com fotos",
        text: "Cada imóvel com sua galeria, descrição, localização e dados principais.",
      },
      {
        title: "Contatos por imóvel",
        text: "Formulário e WhatsApp com o anúncio já indicado, para que nenhum contato se perca.",
      },
      {
        title: "Painel para administrar",
        text: "Cadastre, edite e pause imóveis você mesmo, sem pedir alterações a um desenvolvedor.",
      },
      {
        title: "Apresentação da imobiliária",
        text: "Sua equipe, sua trajetória e seus serviços, com uma imagem profissional.",
      },
      {
        title: "Adaptado ao celular",
        text: "A maioria procura imóveis pelo celular: o site é pensado primeiro para essa tela.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo imobiliária",
        title: "Uma busca clara, páginas com fotos e painel de gestão.",
        text: "Assim pode ficar a sua imobiliária: busca por operação, tipo e cidade, imóveis em destaque com suas fotos e um formulário de contato em cada página, com um painel para administrar tudo.",
        layout: "single",
        images: [
          {
            src: "/projects/inmobiliaria-demo/laptop-tablet.jpg",
            alt: "Demo de site imobiliário com busca e imóveis em destaque no notebook e página de imóvel no tablet",
          },
        ],
      },
    ],
    steps: stepsPt,
    faq: [
      {
        question: "Posso cadastrar e retirar imóveis eu mesmo?",
        answer:
          "Sim. Incluímos um painel simples para publicar, editar e pausar imóveis sem conhecimentos técnicos.",
      },
      {
        question: "Também serve para empreendimentos?",
        answer:
          "Sim. Podemos criar um site para um empreendimento específico, com suas unidades, plantas e formulário de contato.",
      },
      {
        question: "Dá para conectar com o WhatsApp?",
        answer:
          "Sim. Cada imóvel pode ter um botão que abre o WhatsApp com o imóvel já indicado.",
      },
    ],
    whatsappText: "Olá! Quero um site para a minha imobiliária.",
  },
  {
    slug: "turismo",
    label: "Turismo",
    path: "/web-para-turismo",
    seoTitle: "Sites para Agências de Viagens e Turismo",
    seoDescription:
      "Sites para agências de viagens, hospedagens e negócios de turismo: pacotes, galerias, reservas e contatos pelo WhatsApp.",
    eyebrow: "Novaire Studio · Web design para turismo",
    title: "Que o seu destino fique tão bonito na tela",
    accent: "quanto é ao vivo.",
    intro:
      "Sites para agências de viagens, hospedagens e negócios de turismo que inspiram os visitantes e os transformam em reservas.",
    heroRatio: "5 / 4",
    heroImages: [
      {
        src: "/projects/turismo-demo/inicio.jpg",
        alt: "Página inicial do site de uma agência de viagens",
        caption: "Demo · Agência de viagens",
      },
      {
        src: "/projects/surf-trips/inicio.jpg",
        alt: "Página inicial do site Surf Trips",
        caption: "Surf Trips",
      },
    ],
    includesTitle: "O que inclui o seu site de turismo",
    includes: [
      {
        title: "Pacotes e experiências",
        text: "Cada destino ou serviço apresentado com fotos, detalhes e preços claros.",
      },
      {
        title: "Galeria visual",
        text: "Imagens grandes que transmitem a experiência, que é o que mais vende no turismo.",
      },
      {
        title: "Reservas online",
        text: "Sistema de reservas com calendário e disponibilidade, para evitar mensagens de ida e volta.",
      },
      {
        title: "Contatos pelo WhatsApp",
        text: "Contato direto para tirar dúvidas e fechar a reserva na hora.",
      },
      {
        title: "Painel de administração",
        text: "Edite pacotes, datas e preços por conta própria, quando precisar.",
      },
      {
        title: "Adaptado ao celular",
        text: "Pensado para quem planeja uma viagem pelo celular, a qualquer hora do dia.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo · Agência de viagens",
        title: "Destinos que inspiram e um caminho direto para entrar em contato.",
        text: "Assim pode ficar a sua agência: uma página inicial com imagens que dão vontade de viajar, destinos e ofertas em detalhe, e a conversa pelo WhatsApp sempre à mão.",
        layout: "gallery",
        images: [
          {
            src: "/projects/turismo-demo/inicio.jpg",
            alt: "Página inicial do site de uma agência de viagens com uma praia caribenha e um avião",
            caption: "Uma página inicial que convida a viajar",
          },
          {
            src: "/projects/turismo-demo/destinos.jpg",
            alt: "Busca de destinos e cards de Caribe, Brasil e Europa",
            caption: "Busca e destinos",
          },
          {
            src: "/projects/turismo-demo/propuesta.jpg",
            alt: "Detalhe de uma oferta de viagem ao Caribe com botão de contato",
            caption: "Cada oferta, em detalhe",
          },
          {
            src: "/projects/turismo-demo/contacto.jpg",
            alt: "Seção de contato pelo WhatsApp de uma agência de viagens",
            caption: "Contato pelo WhatsApp",
          },
        ],
      },
      {
        eyebrow: "Demo · Viagens de surfe",
        title: "Uma marca com identidade própria, desde a primeira rolagem.",
        text: "Para um negócio de viagens de surfe: uma página inicial com imagens em tela cheia, destinos em movimento e um formulário que monta o contato e o envia pelo WhatsApp.",
        ratio: "1100 / 865",
        layout: "steps",
        images: [
          {
            src: "/projects/surf-trips/inicio.jpg",
            alt: "Página inicial do site Surf Trips com surfistas diante do mar",
            caption: "Página inicial em tela cheia",
          },
          {
            src: "/projects/surf-trips/destinos.jpg",
            alt: "Faixa animada de destinos como Sri Lanka, Europa e Costa Rica",
            caption: "Destinos em movimento",
          },
          {
            src: "/projects/surf-trips/formulario.jpg",
            alt: "Formulário de contato com destino, nível e número de pessoas",
            caption: "Formulário que chega pelo WhatsApp",
          },
        ],
      },
    ],
    steps: stepsPt,
    faq: [
      {
        question: "Dá para receber reservas pelo site?",
        answer:
          "Sim. Podemos incluir um sistema de reservas com calendário e disponibilidade, como o que usamos na nossa própria agenda online.",
      },
      {
        question: "Serve para hospedagens e não só para agências?",
        answer:
          "Sim. Criamos sites para agências, hospedagens, passeios e outros negócios de turismo.",
      },
      {
        question: "Posso atualizar preços e pacotes eu mesmo?",
        answer:
          "Sim, com um painel de administração simples, sem depender de um desenvolvedor.",
      },
    ],
    whatsappText: "Olá! Quero um site para o meu negócio de turismo.",
  },
  {
    slug: "esteticas",
    label: "Clínicas de estética",
    path: "/web-para-esteticas",
    seoTitle: "Sites para Clínicas de Estética",
    seoDescription:
      "Sites para clínicas de estética e spas com catálogo de tratamentos, agendamento online com calendário e painel de gestão da agenda.",
    eyebrow: "Novaire Studio · Web design para clínicas de estética",
    title: "Que suas clientes agendem o horário",
    accent: "sem precisar te escrever.",
    intro:
      "Sites para clínicas de estética, spas e salões de beleza, com catálogo de tratamentos, agendamento online e gestão da agenda em um só lugar.",
    heroRatio: "16 / 10",
    heroImages: [
      {
        src: "/projects/esteticas/sitio-inicio.jpg",
        alt: "Página inicial do site de uma clínica de estética",
        caption: "Demo · Clínica de estética",
      },
      {
        src: "/projects/esteticas/turnos-calendario.jpg",
        alt: "Calendário de agendamento de horários",
        caption: "Agendamento online",
      },
    ],
    includesTitle: "O que inclui o seu site de estética e a gestão de agendamentos",
    includes: [
      {
        title: "Catálogo de tratamentos",
        text: "Cada serviço com descrição, duração e preço de referência, organizado por categorias e com busca.",
      },
      {
        title: "Agendamento online",
        text: "Suas clientes escolhem serviço, profissional, dia e horário em poucos passos, pelo celular.",
      },
      {
        title: "Calendário e disponibilidade",
        text: "Os horários ocupados deixam de ser oferecidos sozinhos: sem sobreposições nem mensagens de ida e volta.",
      },
      {
        title: "Confirmação e lembretes",
        text: "A cliente recebe a confirmação do agendamento e um aviso para lembrar.",
      },
      {
        title: "Painel de gestão da agenda",
        text: "Você vê e administra horários, serviços, preços e profissionais em um painel simples.",
      },
      {
        title: "Design sob medida",
        text: "Um site com a identidade da sua clínica: fotos, cores e tipografia que transmitem calma e confiança.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo · Clínica de estética",
        title: "Um site que transmite calma e vende seus tratamentos.",
        text: "Assim pode ficar a sua clínica: fotografias cuidadas, seus tratamentos mais procurados à vista e um botão de agendar sempre presente.",
        layout: "wide",
        images: [
          {
            src: "/projects/esteticas/sitio-inicio.jpg",
            alt: "Página inicial do site de uma clínica de estética com tratamentos e botão de agendar",
          },
          {
            src: "/projects/esteticas/sitio-reservar.jpg",
            alt: "Seção final do site de estética com serviços, horários e contato",
          },
        ],
      },
      {
        eyebrow: "Gestão de agendamentos",
        title: "Da escolha do serviço ao agendamento confirmado, em três passos.",
        text: "O sistema de agendamento guia suas clientes: escolhem o tratamento, veem só os dias e horários livres e recebem a confirmação na hora.",
        layout: "steps",
        images: [
          {
            src: "/projects/esteticas/turnos-servicios.jpg",
            alt: "Passo 1 do agendamento: lista de serviços com preços e busca",
            caption: "Escolha o serviço",
          },
          {
            src: "/projects/esteticas/turnos-calendario.jpg",
            alt: "Passo 3 do agendamento: calendário com dias e horários disponíveis",
            caption: "Dia e horário disponíveis",
          },
          {
            src: "/projects/esteticas/turnos-confirmacion.jpg",
            alt: "Tela de agendamento confirmado",
            caption: "Agendamento confirmado",
          },
        ],
      },
    ],
    steps: stepsPt,
    faq: [
      {
        question: "Minhas clientes podem agendar pelo celular?",
        answer:
          "Sim. O sistema de agendamento é pensado primeiro para o celular: escolhem serviço, dia e horário em poucos passos.",
      },
      {
        question: "Posso gerenciar vários profissionais e serviços?",
        answer:
          "Sim. Cada serviço tem sua duração e preço, e os horários podem ser atribuídos a diferentes profissionais.",
      },
      {
        question: "Vou poder mudar preços e horários eu mesma?",
        answer:
          "Sim. Incluímos um painel de gestão para editar serviços, preços e horários e ver a agenda sem depender de um desenvolvedor.",
      },
    ],
    whatsappText: "Olá! Quero um site com agendamento online para a minha clínica de estética.",
  },
  {
    slug: "academias",
    label: "Escolas e cursos",
    path: "/web-para-academias",
    seoTitle: "Sites para Escolas e Cursos",
    seoDescription:
      "Sites para escolas, institutos e cursos profissionalizantes: catálogo de cursos, próximas turmas com vagas, metodologia e contato ou inscrição pelo WhatsApp.",
    eyebrow: "Novaire Studio · Web design para escolas e cursos",
    title: "Que suas turmas lotem com",
    accent: "um site que ajuda a escolher.",
    intro:
      "Sites para escolas, institutos e cursos profissionalizantes que mostram sua proposta com clareza, publicam as próximas turmas e transformam visitas em inscrições.",
    heroRatio: "5 / 4",
    heroImages: [
      {
        src: "/projects/academia-demo/inicio.jpg",
        alt: "Página inicial do site de uma escola de mecânica",
        caption: "Demo · Escola de cursos",
      },
    ],
    includesTitle: "O que inclui o seu site de cursos e formação",
    includes: [
      {
        title: "Catálogo de cursos",
        text: "Cada curso com conteúdo, duração, modalidade e para quem é.",
      },
      {
        title: "Próximas turmas e vagas",
        text: "Calendário de inícios com horários e vagas disponíveis, sempre à vista.",
      },
      {
        title: "Inscrição e contatos",
        text: "Botão de contato pelo WhatsApp em cada curso e formulário para garantir a vaga.",
      },
      {
        title: "Sua metodologia, bem contada",
        text: "Como se aprende, quem ensina e quais resultados esperar, para gerar confiança.",
      },
      {
        title: "Painel para atualizar turmas",
        text: "Edite cursos, vagas e datas por conta própria, sem depender de um desenvolvedor.",
      },
      {
        title: "Adaptado ao celular",
        text: "Seus futuros alunos comparam opções pelo celular: o site é pensado para essa tela.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo · Escola de cursos de mecânica",
        title: "Uma proposta clara, com cursos e turmas à vista.",
        text: "Assim pode ficar a sua escola: uma página inicial que diz o que se aprende, uma lista das próximas turmas com vagas e um botão de contato em cada uma.",
        layout: "gallery",
        images: [
          {
            src: "/projects/academia-demo/inicio.jpg",
            alt: "Página inicial do site de uma escola de mecânica automotiva com botões de cursos e turmas",
            caption: "Início e proposta",
          },
          {
            src: "/projects/academia-demo/fechas.jpg",
            alt: "Lista das próximas turmas com vagas livres e botão de contato",
            caption: "Próximas turmas e vagas",
          },
        ],
      },
      {
        eyebrow: "Metodologia",
        title: "Mostre como se aprende, não só o que se ensina.",
        text: "Uma seção de metodologia com passos numerados e uma imagem do ofício ajuda o aluno a entender a sua forma de ensinar antes de te escrever.",
        layout: "wide",
        images: [
          {
            src: "/projects/academia-demo/metodologia.jpg",
            alt: "Seção de metodologia de uma escola com três passos e foto de um painel de carro",
          },
        ],
      },
    ],
    steps: stepsPt,
    faq: [
      {
        question: "Posso publicar as datas e as vagas de cada curso?",
        answer:
          "Sim. Montamos uma lista das próximas turmas com horários e vagas, e um painel para você mesmo atualizar.",
      },
      {
        question: "Os alunos podem se inscrever pelo site?",
        answer:
          "Podem tirar dúvidas ou garantir a vaga com um formulário ou pelo WhatsApp. Se você precisar de inscrição e pagamentos online, também avaliamos.",
      },
      {
        question: "Serve para qualquer tipo de curso?",
        answer:
          "Sim: ofícios, idiomas, formação profissional, oficinas e cursos online ou presenciais.",
      },
    ],
    whatsappText: "Olá! Quero um site para a minha escola de cursos.",
  },
  {
    slug: "concesionarias",
    label: "Concessionárias",
    path: "/web-para-concesionarias",
    seoTitle: "Sites para Concessionárias de Veículos",
    seoDescription:
      "Sites para concessionárias e revendas de veículos: estoque com busca, avaliação do usado na troca, financiamento e contato direto pelo WhatsApp.",
    eyebrow: "Novaire Studio · Web design para concessionárias",
    title: "Que o seu estoque apareça como o que ele é:",
    accent: "uma oportunidade.",
    intro:
      "Sites para concessionárias e revendas de veículos com estoque atualizado, busca de veículos, avaliação do usado na troca e contato direto com seus vendedores.",
    heroRatio: "16 / 10",
    heroImages: [
      {
        src: "/projects/concesionaria-demo/inicio.jpg",
        alt: "Página inicial do site de uma concessionária com busca de veículos",
        caption: "Demo · Concessionária",
      },
    ],
    includesTitle: "O que inclui o seu site de concessionária",
    includes: [
      {
        title: "Estoque com busca",
        text: "Os veículos disponíveis, com filtros por tipo, marca e data de entrada.",
      },
      {
        title: "Páginas com fotos e dados",
        text: "Cada veículo com galeria, ano, quilometragem, preço e botão de contato.",
      },
      {
        title: "Avaliação do usado na troca",
        text: "Um formulário para o cliente enviar fotos, quilometragem e a descrição do seu usado.",
      },
      {
        title: "Contatos pelo WhatsApp",
        text: "Botão flutuante e contato direto com o vendedor a partir de cada veículo.",
      },
      {
        title: "Painel para cadastrar veículos",
        text: "Publique, edite e marque como vendidos seus veículos sem pedir alterações a ninguém.",
      },
      {
        title: "Comparador e documentação",
        text: "Seções para comparar veículos e tirar dúvidas sobre documentação e financiamento.",
      },
    ],
    exampleSlugs: [],
    showcases: [
      {
        eyebrow: "Demo · Concessionária",
        title: "Uma busca de veículos logo de cara.",
        text: "Assim pode ficar a sua revenda: uma página inicial marcante com busca no estoque, acesso para avaliar o usado na troca e contato direto pelo WhatsApp e Instagram.",
        layout: "wide",
        images: [
          {
            src: "/projects/concesionaria-demo/inicio.jpg",
            alt: "Página inicial do site de uma concessionária com busca de veículos por tipo e marca",
          },
        ],
      },
      {
        eyebrow: "Troca",
        title: "Transforme quem quer dar o usado na troca em contato.",
        text: "Um bloco em destaque convida a avaliar o veículo usado, com fotos e quilometragem, para recebê-lo como parte do pagamento ou na troca.",
        layout: "single",
        ratio: "922 / 857",
        images: [
          {
            src: "/projects/concesionaria-demo/permuta.jpg",
            alt: "Bloco para avaliar um veículo usado na troca, com anos de trajetória",
          },
        ],
      },
    ],
    steps: stepsPt,
    faq: [
      {
        question: "Posso cadastrar e atualizar o estoque eu mesmo?",
        answer:
          "Sim. Incluímos um painel para publicar, editar e marcar seus veículos como vendidos.",
      },
      {
        question: "Dá para conectar com o WhatsApp e as redes sociais?",
        answer:
          "Sim. Cada veículo pode ter um botão de contato pelo WhatsApp, e o site leva ao seu Instagram e a outros canais.",
      },
      {
        question: "Dá para oferecer financiamento e avaliação de usados na troca?",
        answer:
          "Sim. Criamos formulários para avaliar o usado e consultar financiamento, que chegam direto aos seus vendedores.",
      },
    ],
    whatsappText: "Olá! Quero um site para a minha concessionária.",
  },
];
