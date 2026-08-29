"use client";

import { useState } from "react";

import type {
  Project,
  ProjectFilter,
} from "@/types/project";

import SidebarProjectRow from "@/components/SidebarProjectRow";

type SidebarGroupProps = {
  label: string;
  prefix: string;

  projects: Project[];

  groupFilter: ProjectFilter;

  onFilterChange: (
    filter: ProjectFilter
  ) => void;
};

export default function SidebarGroup({
  label,
  prefix,
  projects,
  groupFilter,
  onFilterChange,
}: SidebarGroupProps) {
  /*
   * Every group starts open,
   * but can still be collapsed.
   */
  const [isOpen, setIsOpen] =
    useState(true);

  return (
    <details
      className="
        collapse
        collapse-plus
        bg-base-100
      "
      open={isOpen}
      onToggle={(event) => {
        setIsOpen(
          event.currentTarget.open
        );
      }}
    >
      <summary
        className="
          collapse-title
          min-h-0
          px-0
          font-semibold
          text-black
        "
      >
        {label}
      </summary>

      <div
        className="
          collapse-content
          px-0
          text-sm
        "
      >
       <div
        className="
            ml-2
            grid
            grid-cols-[80px_minmax(0,1fr)]
            items-start
            gap-3

            lg:grid-cols-[20%_1fr]
        "
        >
          {projects.map((project) => (
            <SidebarProjectRow
              key={project.id}
              project={project}
              prefix={prefix}
              groupFilter={
                groupFilter
              }
              onFilterChange={
                onFilterChange
              }
            />
          ))}
        </div>
      </div>
    </details>
  );
}