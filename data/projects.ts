export type ProjectId = "cejusc" | "meridian" | "paes" | "lidimoda";

export type ProjectSlug =
  | "cejusc-empresarial"
  | "meridian"
  | "paes-servicos"
  | "lidimoda";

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
    short: "CEJUSC EMPRESARIAL",
    subtitle: "Sistema de organização e preparação de audiências.",
    category: "AUTOMAÇÃO DE ROTINA JURÍDICA",
    shortDescription:
      "Sistema criado na rotina do estágio para transformar uma tarefa repetitiva em um fluxo ágil de preparação de audiências.",
    fullDescription:
      "Nasceu de uma necessidade real no estágio e hoje faz parte da rotina de trabalho. Em vez de redigir termos de audiência do zero a cada atendimento, o sistema organiza o fluxo e entrega o termo pronto — basta copiar e colar, poupando tempo e reduzindo retrabalho.",
    description:
      "Nasceu de uma necessidade real no estágio e hoje faz parte da rotina de trabalho. Em vez de redigir termos de audiência do zero a cada atendimento, o sistema organiza o fluxo e entrega o termo pronto — basta copiar e colar, poupando tempo e reduzindo retrabalho.",
    origin:
      "Sistema criado na rotina do estágio para transformar uma tarefa repetitiva em um fluxo ágil de preparação de audiências.",
    solution:
      "Em vez de redigir termos de audiência do zero a cada atendimento, o sistema organiza o fluxo e entrega o termo pronto — basta copiar e colar, poupando tempo e reduzindo retrabalho.",
    originalUrl: null,
  },
  {
    id: "meridian",
    slug: "meridian",
    number: "02",
    title: "Meridian",
    short: "MERIDIAN",
    subtitle: "Personal Command Center",
    category: "PROJETO AUTORAL",
    shortDescription:
      "Proposta autoral de Personal Command Center: nasceu como um centro de comando pessoal e evoluiu para uma ferramenta única de organização.",
    fullDescription:
      "Diferente dos projetos comerciais, a Meridian nasceu com a ideia de ser o meu próprio comandante no dia a dia — reunindo finanças, faculdade, agenda, lembretes e viagens em um único ambiente com assistente contextual integrada.",
    description:
      "Diferente dos projetos comerciais, a Meridian nasceu com a ideia de ser o meu próprio comandante no dia a dia — reunindo finanças, faculdade, agenda, lembretes e viagens em um único ambiente com assistente contextual integrada.",
    origin:
      "Proposta autoral de Personal Command Center: nasceu como um centro de comando pessoal e evoluiu para uma ferramenta única de organização.",
    solution:
      "Interface própria construída para centralizar finanças, faculdade, agenda, lembretes e viagens em um único ambiente com assistente contextual integrada.",
    originalUrl: null,
  },
  {
    id: "paes",
    slug: "paes-servicos",
    number: "03",
    title: "Paes Serviços",
    short: "PAES SERVIÇOS",
    subtitle: "Website institucional e qualificação comercial",
    category: "GESTÃO DE FACILITIES B2B",
    shortDescription:
      "Site institucional desenvolvido para apresentar os serviços da empresa com seriedade e direcionar o cliente direto para o WhatsApp.",
    fullDescription:
      "Estrutura corporativa pensada para transmitir profissionalismo e credibilidade imediata, organizando as frentes de atuação em facilities e conduzindo o interessado direto para o atendimento comercial via WhatsApp.",
    description:
      "Estrutura corporativa pensada para transmitir profissionalismo e credibilidade imediata, organizando as frentes de atuação em facilities e conduzindo o interessado direto para o atendimento comercial via WhatsApp.",
    origin:
      "Site institucional desenvolvido para apresentar os serviços da empresa com seriedade e direcionar o cliente direto para o WhatsApp.",
    solution:
      "Estrutura corporativa pensada para transmitir profissionalismo e credibilidade imediata, organizando as frentes de atuação em facilities e conduzindo o interessado direto para o atendimento comercial via WhatsApp.",
    originalUrl: STUDIO_LINKS.paesExternal,
  },
  {
    id: "lidimoda",
    slug: "lidimoda",
    number: "04",
    title: "Lidimoda",
    short: "LIDIMODA",
    subtitle: "E-commerce de moda feminina",
    category: "COMÉRCIO DIGITAL",
    shortDescription:
      "Loja virtual de moda feminina que mantém a marca funcionando 24 horas por dia, permitindo compras a qualquer momento.",
    fullDescription:
      "Vitrine digital feita para dar autonomia total à cliente: mesmo de madrugada, às 3h da manhã, é possível explorar as peças, escolher tamanhos, montar a sacola e fechar o pedido sem depender de atendimento humano na hora.",
    description:
      "Vitrine digital feita para dar autonomia total à cliente: mesmo de madrugada, às 3h da manhã, é possível explorar as peças, escolher tamanhos, montar a sacola e fechar o pedido sem depender de atendimento humano na hora.",
    origin:
      "Loja virtual de moda feminina que mantém a marca funcionando 24 horas por dia, permitindo compras a qualquer momento.",
    solution:
      "Vitrine digital feita para dar autonomia total à cliente: explorar peças, escolher tamanhos, montar a sacola e fechar o pedido a qualquer hora.",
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
