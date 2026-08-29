"use client";

import { useState } from "react";

import type {
  Project,
  ProjectFilter,
} from "@/types/project";

import { projectCategories } from "@/config/categories";

import ProjectSidebar from "@/components/ProjectSidebar";
import ProjectCard from "@/components/ProjectCard";

type ProjectBrowserProps = {
  projects: Project[];
};

export default function ProjectBrowser({
  projects,
}: ProjectBrowserProps) {
  const [filter, setFilter] =
    useState<ProjectFilter>({
      type: "all",
    });

  const filteredProjects = projects.filter(
    (project) => {
      if (filter.type === "all") {
        return true;
      }

      if (filter.type === "category") {
        return project.categoryIds.includes(
          filter.id
        );
      }

      if (filter.type === "year") {
        return project.year === filter.year;
      }

      return true;
    }
  );

  let filterLabel = "All";

  if (filter.type === "category") {
    filterLabel =
      projectCategories.find(
        (category) =>
          category.id === filter.id
      )?.label ?? "";
  }

  if (filter.type === "year") {
    filterLabel = String(filter.year);
  }

  return (
    <section
      className="
        grid
        min-h-[60vh]
        w-[90%]
        grid-cols-[28%_1px_minmax(0,1fr)]
      "
    >
      <ProjectSidebar
        projects={projects}
        filter={filter}
        onFilterChange={setFilter}
      />

      <div className="bg-gray-400" />

      <div className="min-w-0 px-8">
        <h1 className="mb-10 text-right text-5xl font-bold">
          {filterLabel} Projects
        </h1>

        <div className="space-y-14">
          {filteredProjects.map(
            (project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}