import type { ProjectCategory } from "@/types/project";

export const projectCategories: ProjectCategory[] = [
  {
    id: "web-development",
    label: "WebApp Development",
    prefix: "webdev",
    color: "#70BEC2",
  },
  {
    id: "robotics-cv",
    label: "Robotics & Computer Vision",
    prefix: "robo_cv",
    color: "#2DBA65",
  },
  {
    id: "ml-ai",
    label: "Machine Learning & AI",
    prefix: "ml_ai",
    color: "#A970F3",
  },
  {
    id: "game-development",
    label: "Game Development",
    prefix: "gamedev",
    color: "#FF9F32",
  },
  {
    id: "ui-ux",
    label: "UI/UX Development",
    prefix: "ui_ux",
    color: "#FFDD32",
  },
];