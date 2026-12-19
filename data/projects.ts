export type ProjectId =
  | "cejusc"
  | "meridian"
  | "paes"
  | "lidimoda"
  | "marcus"
  | "certidoes"
  | "milklandia";

export type ProjectSlug =
  | "cejusc-empresarial"
  | "meridian"
  | "paes-servicos"
  | "lidimoda"
  | "marcus-costa-advocacia"
  | "sistema-para-oficial-de-justica"
  | "milklandia-conceito";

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
  marcus: "https://igrdds87-png.github.io/marcus-costa-advocacia/",
  milklandia: "https://igrdds87-png.github.io/milklandia-macapa-shopping/",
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
  {
    id: "marcus",
    slug: "marcus-costa-advocacia",
    number: "05",
    title: "Marcus Costa Advocacia",
    short: "Marcus Costa",
    subtitle:
      "Site de advocacia criminal com contato direto pelo WhatsApp, 24 horas.",
    category: "SITE COMERCIAL JURÍDICO",
    shortDescription:
      "Site de um escritório de advocacia criminal que apresenta a equipe, a trajetória e o plantão 24h, e leva o cliente urgente direto ao advogado certo.",
    fullDescription:
      "Em advocacia criminal, quem procura ajuda muitas vezes está numa urgência. O site reúne credenciais, equipe, áreas de atuação, obra publicada e imprensa em uma única página, e coloca o contato com cada advogado a um toque de distância, a qualquer hora.",
    description:
      "Em advocacia criminal, quem procura ajuda muitas vezes está numa urgência. O site reúne credenciais, equipe, áreas de atuação, obra publicada e imprensa em uma única página, e coloca o contato com cada advogado a um toque de distância, a qualquer hora.",
    origin:
      "Escritório que precisava transmitir autoridade e ser encontrado rápido em situações de urgência.",
    solution:
      "Página única com credenciais, equipe e plantão 24h, com WhatsApp direto para cada advogado.",
    scope: "Design & Desenvolvimento",
    type: "Site comercial",
    technologies: "HTML, CSS, JavaScript",
    accessLabel: "Visitar site",
    domainLabel: "marcus-costa-advocacia",
    slides: [
      {
        src: "/images/real/marcus-home.png",
        caption:
          "Abertura do site com a identidade do escritório e o plantão 24h em destaque.",
      },
      {
        src: "/images/real/marcus-obra.png",
        caption:
          "Seção da obra publicada, com apresentação interativa do livro.",
      },
    ],
    editorialParagraphs: [
      "Um escritório de defesa criminal vive de confiança e de velocidade. A página precisava mostrar trajetória, equipe e presença na imprensa, sem parecer pesada, e deixar claro que há plantão a qualquer hora.",
      "Organizei tudo numa página única com seções numeradas e botões de WhatsApp separados por advogado, cada um com a mensagem inicial já preenchida, para o contato começar sem atrito.",
    ],
    highlights: [
      {
        title: "Plantão 24h em um toque",
        description:
          "Botões de WhatsApp por advogado, com mensagem pronta para urgências.",
      },
      {
        title: "Autoridade em uma página",
        description:
          "Trajetória, equipe, áreas de atuação, obra publicada e imprensa organizadas por seções.",
      },
      {
        title: "Livro em destaque",
        description:
          "Seção dedicada à obra do advogado, com links de compra impresso e e-book.",
      },
    ],
    originalUrl: STUDIO_LINKS.marcus,
  },
  {
    id: "certidoes",
    slug: "sistema-para-oficial-de-justica",
    number: "06",
    title: "Sistema para Oficial de Justiça",
    short: "Oficial de Justiça",
    subtitle: "Do registro da diligência à certidão pronta para o PJe.",
    category: "SISTEMA PROFISSIONAL",
    shortDescription:
      "Ferramenta de uso restrito que transforma o registro de uma diligência em uma certidão formatada, pronta para copiar ao PJe.",
    fullDescription:
      "Depois de cada diligência, o oficial de justiça precisa redigir uma certidão. O sistema reúne o tipo de ato, o resultado e os dados do mandado em um formulário e gera o documento formatado, pronto para copiar para o PJe, exportar ou enviar por e-mail.",
    description:
      "Depois de cada diligência, o oficial de justiça precisa redigir uma certidão. O sistema reúne o tipo de ato, o resultado e os dados do mandado em um formulário e gera o documento formatado, pronto para copiar para o PJe, exportar ou enviar por e-mail.",
    origin:
      "Profissional do Judiciário que repetia a redação de certidões parecidas a cada mandado cumprido.",
    solution:
      "Formulário guiado que gera a certidão formatada, com exportação em PDF e Word e cópia direta para o PJe.",
    scope: "Design & Desenvolvimento",
    type: "Sistema interno",
    technologies: "HTML, CSS, JavaScript",
    accessLabel: "Uso restrito",
    domainLabel: "sistema-restrito",
    slides: [
      {
        src: "/images/real/mandados-form.png",
        caption:
          "Formulário de diligência: tipo de ato, resultado, mandado, destinatário, data e hora.",
      },
      {
        src: "/images/real/mandados-certidao.png",
        caption:
          "Certidão gerada com opções de PDF, Word, e-mail e cópia para o PJe.",
      },
    ],
    editorialParagraphs: [
      "Cada mandado cumprido termina em uma certidão, e boa parte do texto se repete de um caso para o outro. O tempo gasto redigindo à mão é tempo tirado do trabalho de campo.",
      "O sistema organiza a diligência em um formulário simples e monta a certidão automaticamente. O acesso é protegido por PIN e o rascunho fica salvo só no próprio aparelho, que pode ser apagado quando o profissional quiser.",
    ],
    highlights: [
      {
        title: "Da diligência à certidão",
        description:
          "Registra o ato e o resultado e gera o documento formatado em segundos.",
      },
      {
        title: "Pronto para o PJe",
        description:
          "Copia direto para o sistema, ou exporta em PDF e Word, ou envia por e-mail.",
      },
      {
        title: "Acesso restrito",
        description:
          "Protegido por PIN, com rascunho local que o próprio usuário pode limpar.",
      },
    ],
    originalUrl: null,
  },
  {
    id: "milklandia",
    slug: "milklandia-conceito",
    number: "07",
    title: "Milklandia, conceito 3D",
    short: "Milklandia",
    subtitle:
      "Conceito visual de um quiosque de chocolates, com rolagem e 3D.",
    category: "CONCEITO VISUAL",
    shortDescription:
      "Estudo visual de um quiosque de chocolates no Macapá Shopping, com abertura animada, vitrine arrastável e comparador entre render 3D e foto real.",
    fullDescription:
      "Um exercício de apresentação: como contar a história de um quiosque ainda em projeto de um jeito que dê vontade de visitar. A página usa rolagem animada, uma vitrine que se explora arrastando e um comparador entre o render 3D e a foto do espaço real.",
    description:
      "Um exercício de apresentação: como contar a história de um quiosque ainda em projeto de um jeito que dê vontade de visitar. A página usa rolagem animada, uma vitrine que se explora arrastando e um comparador entre o render 3D e a foto do espaço real.",
    origin:
      "Ideia de apresentar o quiosque antes da inauguração, mostrando como ele ficaria no espaço real.",
    solution:
      "Página de rolagem com 3D, vitrine interativa e comparador entre render e foto do local.",
    scope: "Design & Desenvolvimento",
    type: "Conceito visual",
    technologies: "HTML, CSS, JavaScript, 3D",
    accessLabel: "Ver conceito",
    domainLabel: "milklandia-conceito",
    slides: [
      {
        src: "/images/real/milklandia-hero.png",
        caption: "Abertura da página, com a rolagem que desmonta o produto.",
      },
      {
        src: "/images/real/milklandia-comparador.png",
        caption:
          "Comparador entre o render 3D e a foto real do espaço no shopping.",
      },
    ],
    editorialParagraphs: [
      "Este é um conceito visual, criado para mostrar o que uma página de apresentação pode fazer por um negócio que ainda não abriu. Não é um site de vendas e não representa a marca oficialmente.",
      "A ideia foi unir movimento e realidade: uma abertura animada, uma vitrine que se explora arrastando e um comparador que coloca o render 3D ao lado da foto do local.",
    ],
    highlights: [
      {
        title: "Rolagem que conta a história",
        description:
          "O produto se desmonta e se revela conforme a página é percorrida.",
      },
      {
        title: "Vitrine interativa",
        description:
          "Os produtos podem ser explorados arrastando ou clicando.",
      },
      {
        title: "Render x espaço real",
        description:
          "Um comparador mostra como o quiosque ficaria no local de verdade.",
      },
    ],
    originalUrl: STUDIO_LINKS.milklandia,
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
