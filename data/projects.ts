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
  kicker: string;
  liveBadge: string;
  description: string;
  origin: string;
  solution: string;
  /** Somente projetos públicos externos (PAES e LidiModa). CEJUSC e Meridian permanecem null por privacidade. */
  originalUrl: string | null;
}

export const STUDIO_LINKS = {
  paes: "https://igrdds87-png.github.io/paes-servicos/",
  lidimoda: "https://lidimoda.vercel.app/",
  meridianIcon: "/images/real/meridian-icon.svg",
};

export const LIDI_IMAGES = {
  casual: "/images/real/lidi-conjunto-casual.jpg",
  knit: "/images/real/lidi-casaco-trico.jpg",
  dress: "/images/real/lidi-vestido-babados.jpg",
};

export const projects: StudioProject[] = [
  {
    id: "cejusc",
    slug: "cejusc-empresarial",
    number: "01",
    title: "CEJUSC Empresarial",
    short: "CEJUSC EMPRESARIAL",
    subtitle: "Automação de rotina jurídica",
    category: "AUTOMAÇÃO DE PROCESSOS",
    kicker: "PRIMEIRA SOLUÇÃO / FLUXO JURÍDICO",
    liveBadge: "ESTUDO DE CASO",
    description:
      "Uma ferramenta construída para organizar etapas da preparação de audiências e reduzir tarefas operacionais repetitivas.",
    origin:
      "A rotina de preparação de audiências exigia reunir dados, conferir etapas e organizar informações em sequência. A primeira solução nasceu para transformar esse fluxo em um processo guiado.",
    solution:
      "Uma aplicação de apoio com etapas para dados iniciais, polos, resultado e elaboração do termo, além de recursos auxiliares para organização das informações.",
    originalUrl: null,
  },
  {
    id: "meridian",
    slug: "meridian",
    number: "02",
    title: "Meridian",
    short: "MERIDIAN",
    subtitle: "Personal Command Center",
    category: "PERSONAL COMMAND CENTER",
    kicker: "PROJETO AUTORAL / ORGANIZAÇÃO PESSOAL",
    liveBadge: "AMBIENTE LOCAL",
    description:
      "Um centro de comando pessoal criado para reunir organização, rotina e contexto em um único ambiente.",
    origin:
      "A Meridian nasceu da vontade de reunir, em um só lugar, partes da vida que costumam ficar espalhadas: agenda, finanças, compromissos acadêmicos, lembretes e planejamento.",
    solution:
      "Uma aplicação modular com dados locais e uma assistente contextual feminina que consulta somente as informações internas disponibilizadas pelo próprio ambiente.",
    originalUrl: null,
  },
  {
    id: "paes",
    slug: "paes-servicos",
    number: "03",
    title: "PAES Serviços",
    short: "PAES SERVIÇOS",
    subtitle: "Website institucional B2B",
    category: "WEBSITE INSTITUCIONAL B2B",
    kicker: "PRESENÇA DIGITAL / EXPERIÊNCIA COMERCIAL",
    liveBadge: "SITE ORIGINAL",
    description:
      "Um site institucional para gestão de facilities, com apresentação dos serviços e um fluxo de qualificação comercial.",
    origin:
      "A empresa precisava apresentar sua atuação de forma mais clara e permitir que potenciais clientes descrevessem o tipo de operação e os serviços de que necessitavam.",
    solution:
      "Um site institucional com identidade própria, narrativa comercial, apresentação das áreas de atuação e composição de uma solicitação estruturada.",
    originalUrl: STUDIO_LINKS.paes,
  },
  {
    id: "lidimoda",
    slug: "lidimoda",
    number: "04",
    title: "Lidimoda",
    short: "LIDIMODA",
    subtitle: "E-commerce de moda feminina",
    category: "E-COMMERCE",
    kicker: "COMÉRCIO DIGITAL / MODA FEMININA",
    liveBadge: "VITRINE DEMO",
    description:
      "Uma loja virtual criada para uma operação de moda feminina, conectando vitrine, escolha de peças, sacola e recebimento dos pedidos.",
    origin:
      "O projeto foi desenvolvido para ajudar um familiar que possui uma loja de moda feminina. A proposta era oferecer uma vitrine digital organizada e simplificar o recebimento dos pedidos.",
    solution:
      "Uma experiência de compra com categorias, seleção de tamanhos, sacola, fluxo de pedidos e integração de pagamento via InfinitePay, com parcelamento de até 12 vezes conforme a configuração da operação.",
    originalUrl: STUDIO_LINKS.lidimoda,
  },
];

export function getProjectById(id: ProjectId): StudioProject {
  return projects.find((p) => p.id === id) ?? projects[0];
}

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
