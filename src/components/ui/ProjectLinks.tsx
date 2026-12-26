import Link from "next/link";
import type { Project } from "@/types";
export default function ProjectLinks({
  project,
  showDetails = false,
}: {
  project: Project;
  showDetails?: boolean;
}) {
  return (
    <div className="project-links">
      {showDetails && (
        <Link className="text-link" href={`/projects#${project.slug}`}>
          Case study ↗
        </Link>
      )}
      {project.repositoryUrl && (
        <a
          className="text-link"
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Source code for ${project.title}`}
        >
          Source code ↗
        </a>
      )}
      {project.demoUrl && (
        <a
          className="text-link"
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live site for ${project.title}`}
        >
          Live site ↗
        </a>
      )}
    </div>
  );
}
