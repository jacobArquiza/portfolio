import type {
  Project,
  ProjectFilter,
} from "@/types/project";

import { projectCategories } from "@/config/categories";

import SidebarGroup from "@/components/SidebarGroup";

type ProjectSidebarProps = {
  projects: Project[];
  filter: ProjectFilter;

  onFilterChange: (filter: ProjectFilter) => void;
};

export default function ProjectSidebar({
  projects,
  filter,
  onFilterChange,
}: ProjectSidebarProps) {
  const years = Array.from(
    new Set(
      projects.map((project) => project.year)
    )
  ).sort((a, b) => b - a);

  return (
    <aside className="pr-8">
      <h1 className="mb-8 text-5xl font-bold">
        Contents
      </h1>

      {/* ALL PROJECTS */}
      <button
        onClick={() =>
          onFilterChange({
            type: "all",
          })
        }
        className={`
          mb-8
          cursor-pointer
          text-left
          transition-colors
          hover:text-gray-500

          ${
            filter.type === "all"
              ? "font-bold"
              : ""
          }
        `}
      >
        All Projects
      </button>

      {/* BY TECHNOLOGY */}
      <h2 className="mb-3 text-2xl font-semibold">
        By Technology
      </h2>

      <div className="space-y-1">
        {projectCategories.map((category) => {
          const categoryProjects = projects.filter(
            (project) =>
              project.categoryIds.includes(
                category.id
              )
          );

          // Don't show empty categories.
          if (categoryProjects.length === 0) {
            return null;
          }

          const categoryFilter: ProjectFilter = {
            type: "category",
            id: category.id,
          };

          const isSelected =
            filter.type === "category" &&
            filter.id === category.id;

          return (
            <SidebarGroup
              key={category.id}
              label={category.label}
              prefix={
                category.prefix ??
                category.id
              }
              projects={categoryProjects}
              groupFilter={categoryFilter}
              isSelected={isSelected}
              onFilterChange={onFilterChange}
            />
          );
        })}
      </div>

      {/* BY YEAR */}
      <h2 className="mb-3 mt-10 text-2xl font-semibold">
        By Year
      </h2>

      <div className="space-y-1">
        {years.map((year) => {
          const yearProjects = projects.filter(
            (project) =>
              project.year === year
          );

          const yearFilter: ProjectFilter = {
            type: "year",
            year,
          };

          const isSelected =
            filter.type === "year" &&
            filter.year === year;

          return (
            <SidebarGroup
              key={year}
              label={String(year)}

              // SidebarProjectRow adds the final "/".
              // This produces:
              //
              // 2025/../
              //
              // like your original portfolio.
              prefix={`${year}/..`}
              projects={yearProjects}
              groupFilter={yearFilter}
              isSelected={isSelected}
              onFilterChange={onFilterChange}
            />
          );
        })}
      </div>
    </aside>
  );
}