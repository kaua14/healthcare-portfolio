export const content = {
  "pt-BR": {
    title: "Kauã Barreto | Produtos Digitais com Visão de Negócio",
    tagline: ["Entendo o negócio.", "Construo produtos", "digitais que fazem sentido."],
    heroIntro: "Nos últimos dois anos, apliquei esse olhar em sistemas de saúde, trabalhando com regras, operações e necessidades reais.",
    projects: "Projetos selecionados",
    viewProjects: "Ver projetos",
    links: "GitHub e LinkedIn",
    moreProjects: "Meus projetos",
    carouselHeading: "Meus projetos",
  },
  en: {
    title: "Kauã Barreto | Business-Led Digital Products",
    tagline: ["I understand business.", "I build digital products", "that make sense."],
    heroIntro: "Over the past two years, I’ve applied this approach in healthcare systems, working with business rules, operations, and real user needs.",
    projects: "Selected Projects",
    viewProjects: "View projects",
    links: "GitHub and LinkedIn",
    moreProjects: "My Projects",
    carouselHeading: "My Projects",
  },
} as const;

export type Locale = keyof typeof content;
