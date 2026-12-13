export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Conversa inicial",
    description:
      "Você explica o que precisa resolver e como sua rotina funciona hoje, sem termos técnicos.",
  },
  {
    number: "02",
    title: "Estrutura e prazo",
    description:
      "Defino o escopo, o formato da solução e o prazo antes de começar a construir.",
  },
  {
    number: "03",
    title: "Construção",
    description:
      "Desenvolvo o projeto e vou te mostrando na prática para ajustar qualquer detalhe no caminho.",
  },
  {
    number: "04",
    title: "Entrega",
    description:
      "Coloco no ar, testo tudo junto com você e fico disponível para ajustes e evolução.",
  },
];
