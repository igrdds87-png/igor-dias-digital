export type ProjectId = "cejusc" | "meridian" | "paes" | "lidimoda" | "mandados";

export type ProjectSlug =
  | "cejusc-empresarial"
  | "meridian"
  | "paes-servicos"
  | "lidimoda" | "raffael-reis-mandados";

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
    title: "CEJUSC EMPRESARIAL",
    short: "CEJUSC EMPRESARIAL",
    subtitle: "Automação de audiências e termos.",
    category: "AUTOMAÇÃO DE ROTINA JURÍDICA",
    shortDescription:
      "Sistema criado no estágio que eliminou a digitação repetitiva e entrega termos de audiência prontos em segundos.",
    fullDescription:
      "Criado a partir de um gargalo real no setor jurídico e adotado na rotina diária de trabalho. Em vez de redigir termos de audiência do zero a cada atendimento, o sistema organiza os dados em etapas e gera o documento formatado automaticamente — basta copiar, colar e seguir para a próxima audiência, poupando tempo e zerando retrabalho.",
    description:
      "Criado a partir de um gargalo real no setor jurídico e adotado na rotina diária de trabalho. Em vez de redigir termos de audiência do zero a cada atendimento, o sistema organiza os dados em etapas e gera o documento formatado automaticamente — basta copiar, colar e seguir para a próxima audiência, poupando tempo e zerando retrabalho.",
    origin:
      "Sistema criado no estágio que eliminou a digitação repetitiva e entrega termos de audiência prontos em segundos.",
    solution:
      "Em vez de redigir termos de audiência do zero a cada atendimento, o sistema organiza os dados em etapas e gera o documento formatado automaticamente.",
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
    shortDescription:
      "Central pessoal criada para reunir finanças, faculdade, agenda, lembretes e viagens em um único painel.",
    fullDescription:
      "Uma proposta única e diferente dos projetos comerciais: a Meridian nasceu para ser o meu próprio centro de comando no dia a dia. Ela reúne controle financeiro, rotina acadêmica, compromissos, lembretes e viagens em um só ambiente, com assistente contextual integrada para decidir mais rápido.",
    description:
      "Uma proposta única e diferente dos projetos comerciais: a Meridian nasceu para ser o meu próprio centro de comando no dia a dia. Ela reúne controle financeiro, rotina acadêmica, compromissos, lembretes e viagens em um só ambiente, com assistente contextual integrada para decidir mais rápido.",
    origin:
      "Central pessoal criada para reunir finanças, faculdade, agenda, lembretes e viagens em um único painel.",
    solution:
      "Reúne controle financeiro, rotina acadêmica, compromissos, lembretes e viagens em um só ambiente, com assistente contextual integrada.",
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
    shortDescription:
      "Site institucional que posiciona a empresa com seriedade e leva o cliente direto para o orçamento no WhatsApp.",
    fullDescription:
      "Projetado para transmitir credibilidade imediata a empresas contratantes no setor de facilities e terceirização. O site organiza as frentes de serviço de forma clara e conduz o visitante sem atritos direto para um atendimento comercial estruturado no WhatsApp.",
    description:
      "Projetado para transmitir credibilidade imediata a empresas contratantes no setor de facilities e terceirização. O site organiza as frentes de serviço de forma clara e conduz o visitante sem atritos direto para um atendimento comercial estruturado no WhatsApp.",
    origin:
      "Site institucional que posiciona a empresa com seriedade e leva o cliente direto para o orçamento no WhatsApp.",
    solution:
      "Organiza as frentes de serviço de forma clara e conduz o visitante sem atritos direto para um atendimento comercial estruturado no WhatsApp.",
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
    shortDescription:
      "Loja virtual que mantém a marca vendendo 24 horas por dia — inclusive de madrugada, sem depender de atendimento.",
    fullDescription:
      "Vitrine digital pensada para dar autonomia total à cliente e escala à loja. Mesmo às 3h da manhã, é possível explorar as peças, escolher tamanhos, montar a sacola e fechar o pedido sozinho — transformando visitas fora do horário comercial em vendas reais.",
    description:
      "Vitrine digital pensada para dar autonomia total à cliente e escala à loja. Mesmo às 3h da manhã, é possível explorar as peças, escolher tamanhos, montar a sacola e fechar o pedido sozinho — transformando visitas fora do horário comercial em vendas reais.",
    origin:
      "Loja virtual que mantém a marca vendendo 24 horas por dia — inclusive de madrugada, sem depender de atendimento.",
    solution:
      "Vitrine digital pensada para dar autonomia total à cliente e transformar visitas fora do horário comercial em vendas reais.",
    originalUrl: STUDIO_LINKS.lidimoda,
  },
];

projects.push({
  id: "mandados", slug: "raffael-reis-mandados", number: "05",
  title: "SISTEMA DE MANDADOS", short: "MANDADOS", subtitle: "Raffael Reis · apoio à rotina do oficial de justiça",
  category: "FERRAMENTA JURÍDICA",
  shortDescription: "Sistema de apoio à elaboração de certidões e autos para oficial de justiça.",
  fullDescription: "Sistema de Mandados — Raffael Reis. Uma ferramenta de apoio à elaboração de certidões e autos para oficial de justiça.",
  description: "Sistema de Mandados — Raffael Reis. Uma ferramenta de apoio à elaboração de certidões e autos para oficial de justiça.",
  origin: "A elaboração de certidões e autos faz parte da rotina do oficial de justiça.",
  solution: "Reúne apoio à elaboração desses documentos em um sistema dedicado.",
  originalUrl: "https://igrdds87-png.github.io/raffael-reis-mandados/",
});
export const projectPresentation: Record<ProjectId, { image: string | null; alt: string; kind: string; features: string[] }> = {
  cejusc: { image: STUDIO_ASSETS.cejuscSlide1, alt: "Tela inicial do CEJUSC Empresarial", kind: "Criado no estágio", features: ["Dados organizados em etapas", "Geração de termos de audiência", "Documento formatado para copiar"] },
  meridian: { image: STUDIO_ASSETS.meridianHome, alt: "Painel anonimizado da Meridian", kind: "Projeto pessoal", features: ["Finanças e rotina acadêmica", "Agenda, lembretes e viagens", "Assistente contextual integrada"] },
  paes: { image: "/images/paes-cover.jpg", alt: "Imagem de apresentação do projeto PAES Serviços", kind: "Projeto comercial", features: ["Apresentação das frentes de serviço", "Site institucional", "Contato comercial pelo WhatsApp"] },
  lidimoda: { image: "/images/real/lidi-conjunto-casual.jpg", alt: "Conjunto de moda feminina do catálogo Lidimoda", kind: "Projeto comercial", features: ["Catálogo de peças", "Escolha de tamanhos", "Sacola e fechamento de pedido"] },
  mandados: { image: null, alt: "", kind: "Sistema para Raffael Reis", features: ["Apoio à elaboração de certidões", "Apoio à elaboração de autos"] },
};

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
