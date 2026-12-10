export type ProjectSlug =
  | "meridian"
  | "cejusc-empresarial"
  | "paes-servicos"
  | "lidimoda";

export interface ProjectItem {
  id: string;
  number: string;
  slug: ProjectSlug;
  name: string;
  category: string;
  featured?: boolean;
  theme: "dark" | "light";
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  differentials: string[];
  features: {
    title: string;
    description: string;
  }[];
  confirmedTechnologies: string[];
  liveUrl: string;
  coverImage: string;
  coverAlt: string;
  demoTitle: string;
  demoSubtitle: string;
  demoDisclaimer: string;
}

export const projects: ProjectItem[] = [
  {
    id: "proj-01",
    number: "01",
    slug: "meridian",
    name: "MERIDIAN",
    category: "Personal Command Center",
    featured: true,
    theme: "dark",
    shortDescription:
      "Plataforma pessoal de gestão que centraliza organização financeira, agenda, atividades acadêmicas, tarefas e lembretes, com assistente contextual integrada.",
    overview:
      "O Meridian é o projeto autoral central de Igor Dias: um Personal Command Center concebido para reunir, em um único ambiente coeso, a gestão financeira, agenda, rotina acadêmica, tarefas e lembretes. A plataforma integra a assistente Meridian — uma personagem feminina projetada para operar com os dados internos disponibilizados pelo próprio Command Center.",
    problem:
      "A rotina pessoal e acadêmica costuma ficar fragmentada entre planilhas isoladas, aplicativos de tarefas, calendários desconectados e anotações dispersas. Essa dispersão gera retrabalho, perda de contexto e dificuldade para enxergar prioridades do dia com clareza.",
    solution:
      "Foi desenhada uma aplicação modular com persistência local, sincronização e interface personalizada de alta legibilidade. Cada módulo conversa com a mesma base interna de contexto, permitindo que a assistente Meridian consulte agenda, calendário, tarefas e registros pessoais do ambiente para oferecer respostas objetivas sobre a rotina cadastrada.",
    differentials: [
      "Aplicação modular",
      "Organização de dados",
      "Persistência local",
      "Sincronização",
      "Experiência personalizada",
      "Assistente inteligente contextual",
    ],
    features: [
      {
        title: "Arquitetura modular integrada",
        description:
          "Módulos independentes para finanças, agenda, atividades acadêmicas, tarefas e lembretes operando sob uma experiência unificada.",
      },
      {
        title: "Assistente Meridian contextual",
        description:
          "Personagem feminina integrada ao contexto interno do Command Center, capaz de cruzar agenda, calendário e registros internos da aplicação.",
      },
      {
        title: "Persistência local e sincronização",
        description:
          "Estrutura pensada para agilidade no uso diário, preservando continuidade dos registros e organização consistente entre sessões.",
      },
      {
        title: "Interface focada em clareza operacional",
        description:
          "Hierarquia visual desenhada para reduzir ruído cognitivo e evidenciar compromissos, prazos e prioridades imediatas.",
      },
    ],
    confirmedTechnologies: [
      "Aplicação Web Modular",
      "Persistência Local",
      "Sincronização de Dados",
      "Assistente Contextual Interna",
    ],
    liveUrl: "https://igrdds87-png.github.io/meridian-command-center/#/",
    coverImage: "/images/meridian-cover.jpg",
    coverAlt:
      "Composição arquitetônica minimalista em pedra escura e bronze representando o Meridian Personal Command Center",
    demoTitle: "Painel demonstrativo do Meridian",
    demoSubtitle:
      "Navegue pelos módulos, altere tarefas ou lançamentos fictícios e consulte a assistente Meridian sobre o contexto interno desta demonstração.",
    demoDisclaimer:
      "Demonstração independente com dados inteiramente fictícios. Nenhuma informação pessoal, financeira ou agenda real do proprietário é exibida.",
  },
  {
    id: "proj-02",
    number: "02",
    slug: "cejusc-empresarial",
    name: "CEJUSC EMPRESARIAL",
    category: "Automação de processos jurídicos",
    theme: "light",
    shortDescription:
      "Aplicação desenvolvida para estruturar a preparação de audiências de conciliação empresarial e a elaboração organizada de termos.",
    overview:
      "O CEJUSC Empresarial transforma uma rotina operacional sensível e repetitiva em um fluxo digital guiado por etapas. A aplicação organiza dados processuais, identificação das partes, comparecimento, representação e resultados de audiência, culminando na montagem estruturada do termo e exportação dos dados.",
    problem:
      "Na condução de audiências de conciliação empresarial, o preenchimento manual de informações em modelos de texto soltos aumenta o risco de inconsistências, omissões de representação e retrabalho na consolidação dos registros.",
    solution:
      "Foi desenvolvido um sistema orientado por etapas claras que conduz o preenchimento desde a identificação do processo e das partes até o desfecho da sessão, gerando automaticamente uma prévia organizada do termo e estruturando os dados para exportação.",
    differentials: [
      "Fluxo guiado por etapas",
      "Identificação das partes",
      "Dados processuais",
      "Tratamento de comparecimento e representação",
      "Seleção de resultados",
      "Geração de termos",
      "Organização de informações",
      "Exportação estruturada de dados",
    ],
    features: [
      {
        title: "Fluxo guiado passo a passo",
        description:
          "Separação lógica entre dados do processo, qualificação das partes, comparecimento e desfecho da audiência.",
      },
      {
        title: "Tratamento de comparecimento e representação",
        description:
          "Registro estruturado da presença de requerente, requerida, prepostos e advogados, refletido diretamente no texto gerado.",
      },
      {
        title: "Geração dinâmica de termos",
        description:
          "Composição automática do texto a partir das escolhas feitas no fluxo, reduzindo erros de digitação e padronizando a redação.",
      },
      {
        title: "Exportação estruturada",
        description:
          "Organização consistente das informações da audiência para facilitar arquivo, conferência e aproveitamento em rotinas administrativas.",
      },
    ],
    confirmedTechnologies: [
      "Aplicação Web",
      "Fluxo Multi-etapas",
      "Geração Dinâmica de Documentos",
      "Exportação Estruturada de Dados",
    ],
    liveUrl: "https://igrdds87-png.github.io/cejusc-empresarial/",
    coverImage: "/images/cejusc-cover.jpg",
    coverAlt:
      "Sala contemporânea minimalista de conciliação em pedra clara e mesa grafite representando o projeto CEJUSC Empresarial",
    demoTitle: "Simulador de fluxo de audiência",
    demoSubtitle:
      "Percorra as etapas com dados fictícios, escolha o resultado da conciliação e visualize o termo ilustrativo gerado em tempo real.",
    demoDisclaimer:
      "Demonstração estritamente ilustrativa com informações fictícias. Não utiliza processos reais e não gera documentos oficiais.",
  },
  {
    id: "proj-03",
    number: "03",
    slug: "paes-servicos",
    name: "PAES SERVIÇOS",
    category: "Website institucional e experiência comercial",
    theme: "light",
    shortDescription:
      "Site institucional para empresa de gestão de facilities e terceirização de serviços, combinando design editorial, animações GSAP e qualificação comercial.",
    overview:
      "Desenvolvido para uma empresa de gestão de facilities e terceirização de serviços, o projeto da Paes Serviços combina posicionamento corporativo, narrativa editorial, animações com GSAP e ScrollTrigger e um fluxo interativo que qualifica visitantes e estrutura solicitações comerciais.",
    problem:
      "Empresas de facilities e terceirização frequentemente apresentam sites genéricos que não transmitem organização operacional nem ajudam o potencial cliente a especificar claramente quais serviços e escopos precisa contratar.",
    solution:
      "Foi construída uma presença institucional com identidade corporativa sóbria, ritmo visual guiado por animações com GSAP e ScrollTrigger, carrossel de serviços e um fluxo interativo de composição da demanda para encaminhamento comercial mais qualificado.",
    differentials: [
      "Identidade visual corporativa",
      "Design editorial",
      "Animações com GSAP",
      "ScrollTrigger",
      "Carrossel de serviços",
      "Interações com o visitante",
      "Qualificação de potenciais clientes",
      "Encaminhamento de solicitações comerciais",
    ],
    features: [
      {
        title: "Narrativa corporativa com design editorial",
        description:
          "Hierarquia limpa, ritmo tipográfico consistente e apresentação clara da proposta de valor em gestão de facilities.",
      },
      {
        title: "Coreografia visual com GSAP e ScrollTrigger",
        description:
          "Transições suaves sincronizadas com a rolagem para valorizar o método de trabalho e os serviços sem comprometer a leitura.",
      },
      {
        title: "Apresentação interativa de serviços",
        description:
          "Organização clara das frentes operacionais com interação direta para exploração do portfólio de atendimento.",
      },
      {
        title: "Qualificação de solicitações comerciais",
        description:
          "Ferramenta que ajuda o visitante a selecionar serviços e perfil do imóvel, gerando uma mensagem comercial estruturada.",
      },
    ],
    confirmedTechnologies: [
      "GSAP",
      "ScrollTrigger",
      "Design Editorial Responsivo",
      "Fluxo de Qualificação Comercial",
    ],
    liveUrl: "https://igrdds87-png.github.io/paes-servicos/#metodo",
    coverImage: "/images/paes-cover.jpg",
    coverAlt:
      "Fachada corporativa contemporânea em pedra clara, vidro e aço grafite representando a Paes Serviços",
    demoTitle: "Compositor de solicitação comercial",
    demoSubtitle:
      "Selecione o perfil do estabelecimento e os serviços desejados para montar uma solicitação comercial pronta para copiar.",
    demoDisclaimer:
      "Simulação interativa independente para demonstrar o fluxo de qualificação comercial do projeto.",
  },
  {
    id: "proj-04",
    number: "04",
    slug: "lidimoda",
    name: "LIDIMODA",
    category: "E-commerce",
    theme: "light",
    shortDescription:
      "Loja virtual de moda feminina com experiência de compra integrada, vitrine organizada por categorias, sacola dinâmica e gestão administrativa de estoque.",
    overview:
      "A Lidimoda é uma loja virtual de moda feminina construída para oferecer uma jornada de compra fluida e visualmente cuidada — da descoberta de peças por categoria e escolha de tamanho até a sacola de compras, controle administrativo de estoque, fluxo de pedidos e integrações comerciais e de pagamento.",
    problem:
      "Operações de moda feminina precisam equilibrar estética de vitrine com agilidade na escolha de grade (tamanhos), clareza na sacola e controle confiável de estoque e pedidos no dia a dia.",
    solution:
      "Foi estruturada uma experiência completa de comércio eletrônico com catálogo segmentado por categorias, página de detalhes das peças, seleção intuitiva de tamanhos, sacola com atualização imediata e retaguarda administrativa para controle de estoque e acompanhamento de pedidos.",
    differentials: [
      "Catálogo de produtos",
      "Organização por categorias",
      "Detalhes das peças",
      "Seleção de tamanhos",
      "Sacola de compras",
      "Controle administrativo de estoque",
      "Fluxo de pedidos",
      "Integrações comerciais e de pagamento",
    ],
    features: [
      {
        title: "Catálogo organizado por categorias",
        description:
          "Navegação limpa entre linhas e estilos de peças, priorizando fotografia e leitura rápida das características de cada item.",
      },
      {
        title: "Detalhes e seleção de grade",
        description:
          "Escolha clara de tamanhos e conferência de detalhes antes da adição à sacola de compras.",
      },
      {
        title: "Sacola dinâmica e fluxo de pedidos",
        description:
          "Cálculo instantâneo de quantidades e subtotal, conduzindo a cliente com clareza até a finalização.",
      },
      {
        title: "Gestão administrativa e integrações",
        description:
          "Controle de estoque, acompanhamento de pedidos e integração com rotinas comerciais e meios de pagamento.",
      },
    ],
    confirmedTechnologies: [
      "E-commerce Web",
      "Catálogo e Gestão de Estoque",
      "Sacola Dinâmica e Fluxo de Pedidos",
      "Integrações Comerciais e de Pagamento",
    ],
    liveUrl: "https://lidimoda.vercel.app/",
    coverImage: "/images/lidimoda-cover.jpg",
    coverAlt:
      "Composição editorial de moda feminina em linho e seda em tons neutros e bronze representando a Lidimoda",
    demoTitle: "Vitrine demonstrativa de compra",
    demoSubtitle:
      "Explore peças demonstrativas, escolha o tamanho, adicione à sacola e acompanhe a atualização dinâmica do subtotal.",
    demoDisclaimer:
      "Vitrine demonstrativa com peças, preços e disponibilidade inteiramente fictícios. Não representa estoque nem valores reais da loja.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: ProjectSlug): {
  previous: ProjectItem;
  next: ProjectItem;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}
