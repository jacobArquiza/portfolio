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
  isSelected: boolean;

  onFilterChange: (filter: ProjectFilter) => void;
};

export default function SidebarGroup({
  label,
  prefix,
  projects,
  groupFilter,
  isSelected,
  onFilterChange,
}: SidebarGroupProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <details
      className="collapse collapse-plus"
      open={isOpen}
      onToggle={(event) => {
        setIsOpen(event.currentTarget.open);
      }}
    >
      <summary
        className={`
          collapse-title
          min-h-0
          cursor-pointer
          px-0
          py-2
          ${isSelected ? "font-bold" : ""}
        `}
      >
        {label}
      </summary>

      <div className="collapse-content px-0">
        <div className="space-y-2 pl-2">
          {projects.map((project) => (
            <SidebarProjectRow
              key={project.id}
              project={project}
              prefix={prefix}
              groupFilter={groupFilter}
              onFilterChange={onFilterChange}
            />
          ))}
        </div>
      </div>
    </details>
  );
}