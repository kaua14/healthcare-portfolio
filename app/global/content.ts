export const content = {
  "pt-BR": {
    title: "Kauã Barreto | Produtos Digitais para a Saúde",
    tagline: ["Desenvolvendo", "Produtos Digitais", "para a Saúde"],
    projects: "Projetos selecionados",
    viewProjects: "Ver projetos",
    links: "GitHub e LinkedIn",
    moreProjects: "Meus projetos",
    carouselHeading: "Meus projetos",
  },
  en: {
    title: "Kauã Barreto | Digital Healthcare Products",
    tagline: ["Building", "Digital Products", "for Healthcare"],
    projects: "Selected Projects",
    viewProjects: "View projects",
    links: "GitHub and LinkedIn",
    moreProjects: "My Projects",
    carouselHeading: "My Projects",
  },
} as const;

export type Locale = keyof typeof content;
