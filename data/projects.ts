export type ProjectId = "cejusc" | "meridian" | "paes" | "lidimoda";

export type ProjectSlug =
  | "cejusc-empresarial"
  | "meridian"
  | "paes-servicos"
  | "lidimoda";

export interface ProjectSlide {
  src: string;
  caption: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface StudioProject {
  id: ProjectId;
  slug: ProjectSlug;
  number: string;
  title: string;
  short: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  description: string;
  origin: string;
  solution: string;
  scope: string;
  type: string;
  technologies: string;
  accessLabel: string;
  domainLabel: string;
  slides: ProjectSlide[];
  editorialParagraphs: string[];
  highlights: ProjectHighlight[];
  /** Somente projetos públicos externos (PAES e LidiModa). CEJUSC e Meridian permanecem null por privacidade. */
  originalUrl: string | null;
}

export const STUDIO_ASSETS = {
  igrddsLogo: "/images/real/logo-igrdds-transparent.png",
  meridianLogo: "/images/real/logo-meridian.png",
  meridianHome: "/images/real/meridian-home-anon.png",
  cejuscSlide1: "/images/real/cejusc-slide-1.png",
  cejuscSlide2: "/images/real/cejusc-slide-2.png",
  lidimodaPoster: "/images/lidimoda-cover.jpg",
};

export const STUDIO_LINKS = {
  paesEmbed: "https://igrdds87-png.github.io/paes-servicos/",
  paesExternal: "https://igrdds87-png.github.io/paes-servicos/#metodo",
  lidimoda: "https://lidimoda.vercel.app/",
};

export const projects: StudioProject[] = [
  {
    id: "cejusc",
    slug: "cejusc-empresarial",
    number: "01",
    title: "CEJUSC Empresarial",
    short: "CEJUSC Empresarial",
    subtitle: "Automação de audiências e termos.",
    category: "AUTOMAÇÃO JURÍDICA",
    shortDescription:
      "Sistema criado no estágio para eliminar digitação repetitiva e gerar termos de audiência prontos em segundos.",
    fullDescription:
      "Criado a partir de uma necessidade real no setor jurídico e adotado na rotina diária de trabalho. Em vez de redigir termos de audiência do zero a cada atendimento, o sistema organiza os dados em etapas e gera o documento formatado automaticamente.",
    description:
      "Criado a partir de uma necessidade real no setor jurídico e adotado na rotina diária de trabalho. Em vez de redigir termos de audiência do zero a cada atendimento, o sistema organiza os dados em etapas e gera o documento formatado automaticamente.",
    origin:
      "Sistema criado no estágio para eliminar digitação repetitiva e gerar termos de audiência prontos em segundos.",
    solution:
      "Organiza os dados em etapas e gera o documento formatado automaticamente.",
    scope: "Design & Desenvolvimento",
    type: "Sistema interno",
    technologies: "Next.js, TypeScript, Automação",
    accessLabel: "Uso interno",
    domainLabel: "cejusc-empresarial",
    slides: [
      {
        src: STUDIO_ASSETS.cejuscSlide1,
        caption:
          "Tela inicial do sistema com fluxo guiado para preenchimento de audiências.",
      },
      {
        src: STUDIO_ASSETS.cejuscSlide2,
        caption:
          "Geração automática do termo formatado, pronto para copiar e seguir.",
      },
    ],
    editorialParagraphs: [
      "O projeto nasceu durante o estágio, a partir de uma rotina em que cada audiência exigia redigir e revisar termos parecidos do zero. O tempo gasto com digitação manual repetitiva atrasava o ritmo dos atendimentos.",
      "A solução organiza as informações em etapas claras e monta o termo formatado automaticamente em segundos. Basta conferir, copiar e seguir para a próxima audiência com muito menos retrabalho.",
    ],
    highlights: [
      {
        title: "Menos digitação manual",
        description:
          "Organiza os dados da audiência em etapas simples e elimina preenchimento repetitivo.",
      },
      {
        title: "Termos prontos em segundos",
        description:
          "Gera o documento já formatado para copiar, colar e seguir para o próximo atendimento.",
      },
      {
        title: "Nascido na prática",
        description:
          "Criado a partir de uma rotina real de estágio e adotado no trabalho diário.",
      },
    ],
    originalUrl: null,
  },
  {
    id: "meridian",
    slug: "meridian",
    number: "02",
    title: "Meridian",
    short: "Meridian",
    subtitle: "Central pessoal para finanças, faculdade, agenda, lembretes e viagens.",
    category: "PRODUTO AUTORAL",
    shortDescription:
      "Central pessoal criada para reunir finanças, faculdade, agenda, lembretes e viagens em um único painel.",
    fullDescription:
      "A Meridian nasceu para ser o meu próprio centro de comando no dia a dia. Ela reúne controle financeiro, rotina acadêmica, compromissos, lembretes e viagens em um só ambiente, com assistente contextual integrada.",
    description:
      "A Meridian nasceu para ser o meu próprio centro de comando no dia a dia. Ela reúne controle financeiro, rotina acadêmica, compromissos, lembretes e viagens em um só ambiente, com assistente contextual integrada.",
    origin:
      "Central pessoal criada para reunir finanças, faculdade, agenda, lembretes e viagens em um único painel.",
    solution:
      "Reúne controle financeiro, rotina acadêmica, compromissos, lembretes e viagens em um só ambiente.",
    scope: "Design & Desenvolvimento",
    type: "Produto autoral",
    technologies: "Next.js, TypeScript, PWA",
    accessLabel: "Uso pessoal",
    domainLabel: "meridian.app",
    slides: [
      {
        src: STUDIO_ASSETS.meridianHome,
        caption:
          "Painel principal reunindo finanças, faculdade, agenda, lembretes e viagens.",
      },
    ],
    editorialParagraphs: [
      "Em vez de dividir a rotina em vários aplicativos diferentes, criei a Meridian para concentrar tudo o que eu precisava acompanhar todos os dias em uma interface limpa e direta.",
      "O painel reúne finanças, faculdade, compromissos, lembretes e viagens no mesmo lugar, com uma assistente integrada que ajuda a consultar informações e decidir mais rápido.",
    ],
    highlights: [
      {
        title: "Tudo em um lugar",
        description:
          "Centraliza finanças, faculdade, agenda, lembretes e viagens em um único painel.",
      },
      {
        title: "Assistente integrada",
        description:
          "Ajuda a consultar informações e tomar decisões rápidas direto no ambiente.",
      },
      {
        title: "Rápido e local-first",
        description:
          "Abre leve no navegador e mantém a rotina acessível sem atraso.",
      },
    ],
    originalUrl: null,
  },
  {
    id: "paes",
    slug: "paes-servicos",
    number: "03",
    title: "Paes Serviços",
    short: "Paes Serviços",
    subtitle: "Site institucional para gestão de facilities e orçamento via WhatsApp.",
    category: "SITE COMERCIAL B2B",
    shortDescription:
      "Site institucional que posiciona a empresa com seriedade e leva o cliente direto para o orçamento no WhatsApp.",
    fullDescription:
      "Projetado para transmitir seriedade imediata a empresas contratantes no setor de facilities e terceirização. O site organiza as frentes de serviço de forma clara e conduz o visitante direto para o atendimento comercial no WhatsApp.",
    description:
      "Projetado para transmitir seriedade imediata a empresas contratantes no setor de facilities e terceirização. O site organiza as frentes de serviço de forma clara e conduz o visitante direto para o atendimento comercial no WhatsApp.",
    origin:
      "Site institucional que posiciona a empresa com seriedade e leva o cliente direto para o orçamento no WhatsApp.",
    solution:
      "Organiza as frentes de serviço de forma clara e conduz o visitante direto para o WhatsApp.",
    scope: "Design & Desenvolvimento",
    type: "Site comercial",
    technologies: "HTML, CSS, JavaScript",
    accessLabel: "Visitar site",
    domainLabel: "paes-servicos",
    slides: [
      {
        src: "/images/real/paes-home.png",
        caption:
          "Apresentação institucional voltada para empresas contratantes de facilities.",
      },
    ],
    editorialParagraphs: [
      "No setor de facilities e terceirização, a primeira impressão conta muito para quem vai contratar. A empresa precisava de uma presença online clara, organizada e direta ao ponto.",
      "Estruturei as frentes de atuação com leitura simples e um caminho sem atrito para o visitante pedir orçamento direto pelo WhatsApp, já chegando com o contexto certo.",
    ],
    highlights: [
      {
        title: "Apresentação direta",
        description:
          "Organiza as frentes de serviço de forma clara para quem precisa contratar.",
      },
      {
        title: "Credibilidade imediata",
        description:
          "Visual limpo e sério pensado para o mercado B2B de facilities.",
      },
      {
        title: "Orçamento sem atrito",
        description:
          "Conduz o visitante direto para uma conversa estruturada no WhatsApp.",
      },
    ],
    originalUrl: STUDIO_LINKS.paesExternal,
  },
  {
    id: "lidimoda",
    slug: "lidimoda",
    number: "04",
    title: "Lidimoda",
    short: "Lidimoda",
    subtitle: "Loja virtual de moda feminina aberta 24 horas.",
    category: "COMÉRCIO DIGITAL",
    shortDescription:
      "Loja virtual que mantém a marca vendendo 24 horas por dia, sem depender de atendimento manual.",
    fullDescription:
      "Vitrine digital pensada para dar autonomia total à cliente. Mesmo fora do horário comercial, é possível explorar as peças, escolher tamanhos, montar a sacola e fechar o pedido sozinha.",
    description:
      "Vitrine digital pensada para dar autonomia total à cliente. Mesmo fora do horário comercial, é possível explorar as peças, escolher tamanhos, montar a sacola e fechar o pedido sozinha.",
    origin:
      "Loja virtual que mantém a marca vendendo 24 horas por dia, sem depender de atendimento manual.",
    solution:
      "Vitrine digital pensada para dar autonomia à cliente e transformar visitas fora do horário comercial em vendas.",
    scope: "Design & Desenvolvimento",
    type: "Loja web",
    technologies: "Next.js, TypeScript, E-commerce",
    accessLabel: "Visitar site",
    domainLabel: "lidimoda.vercel.app",
    slides: [
      {
        src: "/images/real/lidimoda-home.png",
        caption:
          "Vitrine digital de moda feminina com escolha de tamanhos e sacola integrada.",
      },
    ],
    editorialParagraphs: [
      "Muitas vendas de moda acontecem à noite ou nos fins de semana, quando o atendimento manual não está disponível. A marca precisava de uma loja leve onde a cliente pudesse escolher tudo sozinha.",
      "Criei uma vitrine pensada para abrir rápido no celular, mostrar as peças com clareza e permitir montar a sacola e fechar o pedido a qualquer hora do dia.",
    ],
    highlights: [
      {
        title: "Aberta 24 horas",
        description:
          "Permite que a cliente escolha peças e feche o pedido mesmo fora do horário comercial.",
      },
      {
        title: "Autonomia na compra",
        description:
          "Tamanhos, fotos e sacola organizados para comprar rápido pelo celular.",
      },
      {
        title: "Menos atendimento manual",
        description:
          "Transforma visitas em pedidos prontos sem depender de resposta na hora.",
      },
    ],
    originalUrl: STUDIO_LINKS.lidimoda,
  },
];

export function getProjectBySlug(slug: string): StudioProject | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: ProjectSlug): {
  previous: StudioProject;
  next: StudioProject;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}
