export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Entendimento",
    description:
      "Mapeio onde a sua rotina trava hoje, quem vai usar e qual resultado precisa aparecer.",
  },
  {
    number: "02",
    title: "Estrutura",
    description:
      "Desenho o caminho mais simples e eficiente antes de escrever a primeira linha de código.",
  },
  {
    number: "03",
    title: "Construção",
    description:
      "Desenvolvo a interface e as integrações com foco em velocidade, uso real e visual limpo.",
  },
  {
    number: "04",
    title: "Validação e entrega",
    description:
      "Testo, ajusto os detalhes com você, publico e deixo tudo pronto para usar no dia a dia.",
  },
];
