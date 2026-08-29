import type {
  Project,
  ProjectFilter,
} from "@/types/project";

type SidebarProjectRowProps = {
  project: Project;
  prefix: string;

  groupFilter: ProjectFilter;

  onFilterChange: (
    filter: ProjectFilter
  ) => void;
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
    <>
      {/* DIRECTORY PREFIX */}
      <button
        onClick={() => onFilterChange(groupFilter)}
        className="
            self-start
            cursor-pointer
            text-left
            text-sm
            font-semibold
            leading-snug
            transition-colors
            hover:text-gray-500
        "
        >
        {prefix}/
        </button>

      {/* PROJECT LINK */}
      <button
        onClick={() => {
            onFilterChange(groupFilter);
            scrollToProject();
        }}
        className="
            self-start
            cursor-pointer
            text-left
            text-sm
            leading-snug
            underline
        "
        >
        {project.name}
    </button>
    </>
  );
}