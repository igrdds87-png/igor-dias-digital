export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Entendimento",
    description: "Contexto, usuários, restrições e problema central.",
  },
  {
    number: "02",
    title: "Estrutura",
    description: "Escopo, arquitetura, fluxos e prioridades.",
  },
  {
    number: "03",
    title: "Construção",
    description: "Interface, funcionalidades e integrações necessárias.",
  },
  {
    number: "04",
    title: "Validação e entrega",
    description: "Testes, refinamento, publicação e orientação de uso.",
  },
];
