export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    number: "01",
    id: "sistemas-sob-medida",
    title: "Sistemas sob medida",
    description:
      "Ferramentas feitas para a rotina real do seu negócio, sem depender de planilhas confusas ou softwares engessados.",
  },
  {
    number: "02",
    id: "sites-e-paginas-comerciais",
    title: "Sites e páginas comerciais",
    description:
      "Sites rápidos, claros e bem resolvidos para apresentar seu trabalho e gerar contato direto.",
  },
  {
    number: "03",
    id: "automacao-de-tarefas",
    title: "Automação de tarefas",
    description:
      "Rotinas que eliminam trabalho manual repetitivo e evitam erro no dia a dia.",
  },
  {
    number: "04",
    id: "catalogos-e-lojas-leves",
    title: "Catálogos e lojas leves",
    description:
      "Lojas simples de atualizar, feitas para abrir rápido no celular e fechar pedido no WhatsApp.",
  },
];
