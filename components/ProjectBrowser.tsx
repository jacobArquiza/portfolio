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

  function handleFilterChange(
    nextFilter: ProjectFilter
  ) {
    /*
     * Legacy behavior:
     *
     * Clicking the currently selected prefix
     * again returns to All Projects.
     */

    if (
      filter.type === "category" &&
      nextFilter.type === "category" &&
      filter.id === nextFilter.id
    ) {
      setFilter({
        type: "all",
      });

      return;
    }

    if (
      filter.type === "year" &&
      nextFilter.type === "year" &&
      filter.year === nextFilter.year
    ) {
      setFilter({
        type: "all",
      });

      return;
    }

    setFilter(nextFilter);
  }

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
      )?.filterLabel ?? "";
  }

  if (filter.type === "year") {
    filterLabel = String(filter.year);
  }

  return (
   <section
        id="main-window"
        className="
            grid
            min-h-[60vh]

            w-[94%]
            grid-cols-[30%_auto_70%]

            md:w-[88%]
            lg:w-[74%]
            xl:w-[66%]
            2xl:w-[60%]
        "
    >
      {/* LEFT INDEX */}
      <ProjectSidebar
        projects={projects}
        filter={filter}
        onFilterChange={handleFilterChange}
      />

      {/* DIVIDER */}
      <div className="hidden h-auto w-0.5 bg-gray-400 lg:block" />

      {/* PROJECT DISPLAY */}
      <div
        id="project-display"
        className="
            mt-3
            flex
            min-w-0
            flex-col
            pl-6
        "
        >
        <div
          className="
            mb-8
            mr-8
            flex
            justify-end
            space-x-4
          "
        >

        <div className="mb-8 flex justify-end space-x-3 lg:mr-8 lg:space-x-4">
            <h1 className="text-4xl font-bold lg:text-5xl">
                {filterLabel}
            </h1>

            <h1 className="text-4xl font-bold lg:text-5xl">
                Projects
            </h1>
        </div>
        </div>

        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}