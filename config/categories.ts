import type { ProjectCategory } from "@/types/project";

export const projectCategories: ProjectCategory[] = [
  {
    id: "web-development",
    label: "WebApp Development",
    prefix: "webdev",

    badgeLabel: "WebApp Dev",
    filterLabel: "WebDev",

    color: "#70BEC2",
  },

  {
    id: "robotics-cv",
    label: "Robotics & Computer Vision",
    prefix: "robo_cv",

    badgeLabel: "Robotics & CV",
    filterLabel: "Robotics & CV",

    color: "#2DBA65",
  },

  {
    id: "ml-ai",
    label: "Machine Learning & AI",
    prefix: "ml_ai",

    badgeLabel: "ML/AI",
    filterLabel: "ML & AI",

    color: "#A970F3",
  },

  {
    id: "game-development",
    label: "Game Development",
    prefix: "gamedev",

    badgeLabel: "Game Development",
    filterLabel: "GameDev",

    color: "#FF9F32",
  },

  {
    id: "ui-ux",
    label: "UI/UX Development",
    prefix: "ui_ux",

    badgeLabel: "UI/UX",
    filterLabel: "UI/UX",

    color: "#FFDD32",
  },
];