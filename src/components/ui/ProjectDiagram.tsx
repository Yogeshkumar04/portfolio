import type { Project } from "@/types";
export default function ProjectDiagram({ project }: { project: Project }) {
  if (!project.workflow) return null;
  return (
    <figure
      className="technical-diagram"
      aria-label={`${project.title} architecture overview`}
    >
      <div className="diagram-title">
        <span>Architecture / overview</span>
        <span aria-hidden="true">↗</span>
      </div>
      <div className="diagram-flow">
        {project.workflow.map((step, i) => (
          <div key={step} className="contents">
            {i > 0 && (
              <span className="diagram-arrow" aria-hidden="true">
                →
              </span>
            )}
            <span className="diagram-node">{step}</span>
          </div>
        ))}
      </div>
      <figcaption className="diagram-caption">
        {project.shortTitle || project.title} · Simplified system flow
      </figcaption>
    </figure>
  );
}
