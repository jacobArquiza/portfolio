import type {
  Project,
  ProjectFilter,
} from "@/types/project";

type SidebarProjectRowProps = {
  project: Project;
  prefix: string;
  groupFilter: ProjectFilter;

  onFilterChange: (filter: ProjectFilter) => void;
};

export default function SidebarProjectRow({
  project,
  prefix,
  groupFilter,
  onFilterChange,
}: SidebarProjectRowProps) {
  function scrollToProject() {
    setTimeout(() => {
      document
        .getElementById(project.id)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 0);
  }

  return (
    <div className="grid grid-cols-[70px_1fr] gap-3">
      {/* Prefix filters the entire group */}
      <button
        onClick={() => onFilterChange(groupFilter)}
        className="
          cursor-pointer
          text-left
          text-sm
          font-semibold
          underline
          transition-colors
          hover:text-gray-500
        "
      >
        {prefix}/
      </button>

      {/* Project name filters, then scrolls to project */}
      <button
        onClick={() => {
          onFilterChange(groupFilter);
          scrollToProject();
        }}
        className="
          cursor-pointer
          text-left
          text-sm
          hover:underline
        "
      >
        {project.name}
      </button>
    </div>
  );
}