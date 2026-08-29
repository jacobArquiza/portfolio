import type { Project } from "@/types/project";
import ProjectMediaGallery from "@/components/ProjectMediaGallery";

import {
  getCategoryById,
  getTechnologyById,
} from "@/lib/projectMetadata";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const categories = project.categoryIds
    .map(getCategoryById)
    .filter(
      (category) => category !== undefined
    );

  const projectTechnologies = project.technologyIds
    .map(getTechnologyById)
    .filter(
      (technology) => technology !== undefined
    );

  const hasResources =
    project.resources &&
    project.resources.length > 0;

  return (
    <article
      className="
        card-body
        mb-[5vw]
        flex-none
        py-0
      "
    >
      {/* TITLE + CATEGORY BADGES */}
      <div
        id={project.id}
        className="card-title"
      >
        {hasResources ? (
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="
                flex
                flex-col
                items-start
                justify-center
              "
            >
              <h2
                className="
                  cursor-pointer
                  text-xl
                  font-bold
                  hover:underline
                "
              >
                {project.name}
              </h2>
            </div>

            <ul
              tabIndex={0}
              className="
                menu
                dropdown-content
                z-[1]
                w-52
                rounded-box
                bg-base-100
                p-2
                shadow
              "
            >
              {project.resources?.map(
                (resource) => (
                  <li key={resource.url}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {resource.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        ) : (
          <h2
            className="
              cursor-pointer
              text-xl
              font-bold
              hover:underline
            "
          >
            {project.name}
          </h2>
        )}

        {categories.map((category) => (
          <div
            key={category.id}
            className="
                badge
                h-auto
                whitespace-nowrap
                text-gray-900
            "
            style={{
                backgroundColor: category.color,
                borderColor: category.color,
            }}
            >
            {category.badgeLabel ?? category.label}
          </div>
        ))}
      </div>

      {/* DATE */}
      {project.dateLabel && (
        <h3
          className="
            text-sm
            font-semibold
            text-gray-400
          "
        >
          {project.dateLabel}
        </h3>
      )}

      {/* MEDIA */}
      {project.media &&
        project.media.length > 0 && (
          <ProjectMediaGallery
            media={project.media}
          />
        )}

      {/* DESCRIPTION */}
      <p className="flex-none">
        {project.description}
      </p>

      {/* TECHNOLOGIES */}
      <div className="card-actions justify-end">
        {projectTechnologies.map(
          (technology) => (
            <div
              key={technology.id}
              className="badge badge-outline"
            >
              {technology.label}
            </div>
          )
        )}
      </div>
    </article>
  );
}