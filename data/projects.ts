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
  description: string;
  origin: string;
  solution: string;
  /** Somente projetos públicos externos (PAES e LidiModa). CEJUSC e Meridian permanecem null por privacidade. */
  originalUrl: string | null;
}

export const STUDIO_ASSETS = {
  igrddsLogo: "/images/real/logo-igrdds.jpeg",
  meridianLogo: "/images/real/logo-meridian.svg",
  cejuscHome: "/images/real/cejusc-home.png",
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
    title: "CEJUSC EMPRESARIAL",
    short: "CEJUSC EMPRESARIAL",
    subtitle: "Sistema de organização e preparação de audiências.",
    category: "AUTOMAÇÃO DE ROTINA JURÍDICA",
    description:
      "Uma ferramenta criada a partir da experiência prática no estágio, para organizar informações e otimizar tarefas relacionadas à rotina de audiências de conciliação.",
    origin:
      "Uma ferramenta criada a partir da experiência prática no estágio, para organizar informações e otimizar tarefas relacionadas à rotina de audiências de conciliação.",
    solution:
      "Estruturada em etapas claras para reduzir tarefas repetitivas na preparação de termos e conferência de informações, mantendo previsibilidade e agilidade no atendimento.",
    originalUrl: null,
  },
  {
    id: "meridian",
    slug: "meridian",
    number: "02",
    title: "MERIDIAN",
    short: "MERIDIAN",
    subtitle: "Personal Command Center",
    category: "PROJETO AUTORAL",
    description:
      "A Meridian é meu centro de comando pessoal. Criei o projeto para reunir em um único ambiente minhas finanças, faculdade, agenda, lembretes e viagens, com uma assistente contextual integrada. Ela nasceu da necessidade de reduzir a dispersão e organizar melhor minha rotina.",
    origin:
      "A Meridian é meu centro de comando pessoal. Criei o projeto para reunir em um único ambiente minhas finanças, faculdade, agenda, lembretes e viagens, com uma assistente contextual integrada.",
    solution:
      "Ela nasceu da necessidade de reduzir a dispersão e organizar melhor minha rotina — combinando módulos integrados e uma assistente contextual que consulta exclusivamente os dados internos do ambiente.",
    originalUrl: null,
  },
  {
    id: "paes",
    slug: "paes-servicos",
    number: "03",
    title: "PAES SERVIÇOS",
    short: "PAES SERVIÇOS",
    subtitle: "Website institucional e qualificação comercial",
    category: "GESTÃO DE FACILITIES B2B",
    description:
      "Site institucional para gestão de facilities e terceirização de serviços, combinando identidade corporativa, apresentação das frentes de atuação e fluxo estruturado de solicitação comercial.",
    origin:
      "Desenvolvido para apresentar a operação da empresa com clareza e permitir que potenciais clientes especificassem o perfil do estabelecimento e os serviços desejados.",
    solution:
      "Presença digital corporativa com navegação fluida, apresentação dos serviços e qualificação comercial integrada.",
    originalUrl: STUDIO_LINKS.paesExternal,
  },
  {
    id: "lidimoda",
    slug: "lidimoda",
    number: "04",
    title: "LIDIMODA",
    short: "LIDIMODA",
    subtitle: "E-commerce de moda feminina",
    category: "COMÉRCIO DIGITAL",
    description:
      "Loja virtual de moda feminina construída para unir vitrine editorial organizada, seleção de peças e tamanhos, sacola de compras e fluxo integrado de pedidos.",
    origin:
      "Criada para estruturar a presença digital e simplificar a jornada de compra online de uma operação real de moda feminina.",
    solution:
      "Vitrine organizada por categorias com experiência de navegação limpa e integração comercial.",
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
