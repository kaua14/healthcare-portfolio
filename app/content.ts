export const content = {
  "pt-BR": {
    title: "Kauã Barreto | Produtos Digitais para a Saúde",
    tagline: ["Desenvolvendo", "Produtos Digitais", "para a Saúde"],
    projects: "Projetos selecionados",
    viewProjects: "Ver projetos",
    links: "GitHub e LinkedIn",
    moreProjects: "Meus projetos",
    carouselHeading: "Meus projetos",
    projectPlaceholders: [
      ["Detecção de fraudes em contas médicas", "Aprendizado de máquina"],
      ["Integração de sistemas", "Python e n8n"],
      ["Automação de processos", "Power Automate"],
      ["Aplicação full-stack", "Next.js e .NET"],
    ],
  },
  en: {
    title: "Kauã Barreto | Digital Healthcare Products",
    tagline: ["Building", "Digital Products", "for Healthcare"],
    projects: "Selected Projects",
    viewProjects: "View projects",
    links: "GitHub and LinkedIn",
    moreProjects: "My Projects",
    carouselHeading: "My Projects",
    projectPlaceholders: [
      ["Medical Billing Fraud Detection", "Machine Learning"],
      ["System Integration", "Python & n8n"],
      ["Workflow Automation", "Power Automate"],
      ["Full-Stack Application", "Next.js & .NET"],
    ],
  },
} as const;

export type Locale = keyof typeof content;
