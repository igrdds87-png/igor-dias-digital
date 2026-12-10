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
      "Aplicações construídas em torno das regras e necessidades de uma operação.",
  },
  {
    number: "02",
    id: "aplicacoes-web",
    title: "Aplicações web",
    description:
      "Ferramentas acessíveis pelo navegador, organizadas para uso diário.",
  },
  {
    number: "03",
    id: "automacao-de-processos",
    title: "Automação de processos",
    description:
      "Fluxos digitais que reduzem repetição, retrabalho e etapas manuais.",
  },
  {
    number: "04",
    id: "sites-experiencias-comerciais",
    title: "Sites e experiências comerciais",
    description:
      "Presença digital, landing pages e e-commerce com foco em clareza e conversão.",
  },
];
