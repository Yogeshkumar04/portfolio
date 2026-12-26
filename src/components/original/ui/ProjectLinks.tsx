import Link from "next/link";
import { ArrowUpRight, CodeXml } from "lucide-react";
import type { Project } from "@/types";

export default function ProjectLinks({
  project,
  showDetails = false,
}: {
  project: Project;
  showDetails?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {showDetails && (
        <Link
          href={`/projects#${project.slug}`}
          className="inline-flex min-h-11 basis-full items-center gap-1 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
        >
          Project details <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      )}
      {project.repositoryUrl && (
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="action-button action-secondary !min-h-11 !px-3 !py-2 !text-xs"
          aria-label={`View source code for ${project.title}`}
        >
          <CodeXml size={15} aria-hidden="true" /> Source code
        </a>
      )}
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="action-button action-secondary !min-h-11 !px-3 !py-2 !text-xs"
          aria-label={`Open live site for ${project.title}`}
        >
          Live site <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
