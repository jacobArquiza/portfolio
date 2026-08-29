import type {
  Project,
  ProjectFilter,
} from "@/types/project";

import { projectCategories } from "@/config/categories";

import SidebarGroup from "@/components/SidebarGroup";

type ProjectSidebarProps = {
  projects: Project[];
  filter: ProjectFilter;

  onFilterChange: (
    filter: ProjectFilter
  ) => void;
};

export default function ProjectSidebar({
  projects,
  filter,
  onFilterChange,
}: ProjectSidebarProps) {
  const years = Array.from(
    new Set(
      projects.map(
        (project) => project.year
      )
    )
  ).sort((a, b) => b - a);

  return (
    <aside
    id="project-index"
    className="
        sticky
        top-[25vh]
        self-start
        space-y-3
        py-3
        pr-6
    "
    >
      <h1 className="mb-8 text-5xl font-bold">
        Contents
      </h1>

      {/* ================================= */}
      {/* BY TECHNOLOGY */}
      {/* ================================= */}

      <section id="by-technology">
        <div
          className="
            flex
            items-end
            justify-start
            hover:opacity-50
          "
        >
          <h2 className="p-0 text-3xl font-semibold">
            B
          </h2>

          <h2 className="p-0 text-2xl font-semibold">
            Y
          </h2>

          <div className="px-1" />

          <h2 className="p-0 text-3xl font-semibold">
            T
          </h2>

          <h2 className="p-0 text-2xl font-semibold">
            ECHNOLOGY
          </h2>
        </div>

        {projectCategories.map(
          (category) => {
            const categoryProjects =
              projects.filter((project) =>
                project.categoryIds.includes(
                  category.id
                )
              );

            if (
              categoryProjects.length === 0
            ) {
              return null;
            }

            const categoryFilter: ProjectFilter =
              {
                type: "category",
                id: category.id,
              };

            return (
              <SidebarGroup
                key={category.id}
                label={category.label}
                prefix={
                  category.prefix ??
                  category.id
                }
                projects={
                  categoryProjects
                }
                groupFilter={
                  categoryFilter
                }
                onFilterChange={
                  onFilterChange
                }
              />
            );
          }
        )}
      </section>

      {/* ================================= */}
      {/* BY YEAR */}
      {/* ================================= */}

      <section id="by-year">
        <div
          className="
            flex
            items-end
            justify-start
            hover:opacity-50
          "
        >
          <h2 className="p-0 text-3xl font-semibold">
            B
          </h2>

          <h2 className="p-0 text-2xl font-semibold">
            Y
          </h2>

          <div className="px-1" />

          <h2 className="p-0 text-3xl font-semibold">
            Y
          </h2>

          <h2 className="p-0 text-2xl font-semibold">
            EAR
          </h2>
        </div>

        {years.map((year) => {
          const yearProjects =
            projects.filter(
              (project) =>
                project.year === year
            );

          const yearFilter: ProjectFilter =
            {
              type: "year",
              year,
            };

          return (
            <SidebarGroup
              key={year}
              label={String(year)}
              prefix={`${year}/..`}
              projects={yearProjects}
              groupFilter={yearFilter}
              onFilterChange={
                onFilterChange
              }
            />
          );
        })}
      </section>
    </aside>
  );
}