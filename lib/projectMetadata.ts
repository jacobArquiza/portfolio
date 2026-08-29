import { projectCategories } from "@/config/categories";
import { technologies } from "@/config/technologies";

export function getCategoryById(id: string) {
  return projectCategories.find(
    (category) => category.id === id
  );
}

export function getTechnologyById(id: string) {
  return technologies.find(
    (technology) => technology.id === id
  );
}