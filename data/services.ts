export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  summary: string;
  deliverableHint: string;
}

export const services: ServiceItem[] = [
  {
    number: "01",
    id: "sistemas-personalizados",
    title: "Desenvolvimento de sistemas personalizados",
    summary:
      "Software criado sob medida para a regra de negócio da sua operação, eliminando planilhas improvisadas e processos manuais desconectados.",
    deliverableHint: "Sistemas sob medida",
  },
  {
    number: "02",
    id: "aplicacoes-web",
    title: "Aplicações web",
    summary:
      "Plataformas rápidas, responsivas e organizadas, acessíveis diretamente pelo navegador com foco em clareza de uso e confiabilidade.",
    deliverableHint: "Aplicação web",
  },
  {
    number: "03",
    id: "automacao-de-processos",
    title: "Automação de processos",
    summary:
      "Transformação de rotinas repetitivas em fluxos digitais guiados, reduzindo erros operacionais e liberando tempo da equipe.",
    deliverableHint: "Automação de processos",
  },
  {
    number: "04",
    id: "ferramentas-administrativas",
    title: "Ferramentas administrativas",
    summary:
      "Painéis internos, geradores de documentos, controles de cadastro e utilitários desenhados para dar ordem e agilidade à gestão diária.",
    deliverableHint: "Ferramenta administrativa",
  },
  {
    number: "05",
    id: "sites-institucionais",
    title: "Sites institucionais",
    summary:
      "Presença digital com identidade própria, design editorial e narrativa comercial clara para posicionar sua marca com autoridade.",
    deliverableHint: "Site institucional",
  },
  {
    number: "06",
    id: "landing-pages",
    title: "Landing pages",
    summary:
      "Páginas objetivas e bem estruturadas para apresentar ofertas, validar serviços e conduzir visitantes qualificados ao contato.",
    deliverableHint: "Landing page",
  },
  {
    number: "07",
    id: "ecommerce",
    title: "E-commerce",
    summary:
      "Lojas virtuais com navegação fluida, vitrine cuidada, sacola intuitiva, controle de estoque e fluxo de pedidos integrado.",
    deliverableHint: "E-commerce",
  },
  {
    number: "08",
    id: "integracoes-solucoes-digitais",
    title: "Integrações e soluções digitais",
    summary:
      "Conexão entre formulários, ferramentas comerciais, pagamentos e fluxos internos para que seus canais trabalhem de forma coordenada.",
    deliverableHint: "Integração / solução digital",
  },
];
