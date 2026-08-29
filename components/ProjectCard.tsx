import type { Project } from "@/types/project";
import ProjectMediaGallery from "./projectMediaGallery";

import {
  getCategoryById,
  getTechnologyById,
} from "@/lib/projectMetadata";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {

    const categories = project.categoryIds
    .map(getCategoryById)
    .filter((category) => category !== undefined);

    const projectTechnologies = project.technologyIds
    .map(getTechnologyById)
    .filter((technology) => technology !== undefined);

    return (
        <article className="card bg-base-100">
        
            <div className="card-body">
                <h2 className="card-title">
                    
                    {project.name}

                    <div className="flex flex-wrap gap-2">
                        {project.resources?.map((resource) => (
                            <a
                            key={resource.url}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm"
                            >
                            {resource.label}
                            </a>
                        ))}

                        {categories.map((category) => (
                            <span
                            key={category.id}
                            className="badge"
                            style={{
                                backgroundColor: category.color,
                            }}
                            >
                            {category.label}
                            </span>
                        ))}
                    </div>

                </h2>

                {project.media && project.media.length > 0 && (
                    <ProjectMediaGallery media={project.media} />
                )}

                <p>{project.description}</p>

                <div className="card-actions justify-end">
                    {projectTechnologies.map((technology) => (
                        <span
                        key={technology.id}
                        className="badge badge-outline"
                        >
                        {technology.label}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
}