export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    number: "01",
    id: "sistemas-personalizados",
    title: "Sistemas personalizados",
    description:
      "Ferramentas desenhadas para as regras exatas da sua operação — sem planilhas soltas nem gambiarras.",
  },
  {
    number: "02",
    id: "aplicacoes-web",
    title: "Aplicações web",
    description:
      "Painéis, catálogos e sistemas rápidos que rodam direto no navegador, no celular ou no computador.",
  },
  {
    number: "03",
    id: "automacao-de-processos",
    title: "Automação de processos",
    description:
      "Fluxos digitais que cortam tarefas manuais repetitivas pela raiz e devolvem horas da sua semana.",
  },
  {
    number: "04",
    id: "sites-lojas-que-convertem",
    title: "Sites e lojas que convertem",
    description:
      "Páginas institucionais e e-commerces feitos para passar autoridade na primeira olhada e levar ao pedido.",
  },
];
