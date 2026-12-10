export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Descoberta",
    description:
      "Entendimento profundo da necessidade, do contexto operacional e do problema real que precisa ser resolvido.",
    focus: "Escuta e diagnóstico",
  },
  {
    number: "02",
    title: "Planejamento",
    description:
      "Definição da solução, escopo funcional, fluxos essenciais e arquitetura mais adequada ao objetivo do projeto.",
    focus: "Estrutura e clareza",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Construção da experiência de uso, hierarquia visual e interface sob medida para a identidade da marca.",
    focus: "Experiência e direção visual",
  },
  {
    number: "04",
    title: "Desenvolvimento",
    description:
      "Implementação limpa, modular e responsiva das funcionalidades, interações e integrações definidas.",
    focus: "Engenharia e acabamento",
  },
  {
    number: "05",
    title: "Validação",
    description:
      "Testes de fluxo, revisão em diferentes telas, ajustes finos de usabilidade, performance e acessibilidade.",
    focus: "Precisão e confiabilidade",
  },
  {
    number: "06",
    title: "Publicação",
    description:
      "Entrega da aplicação em produção, conferência final e orientações objetivas de utilização e evolução.",
    focus: "Entrada em operação",
  },
];
