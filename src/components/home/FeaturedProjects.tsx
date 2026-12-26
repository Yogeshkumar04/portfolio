import Link from "next/link";
import { projects } from "@/data/projects";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectLinks from "@/components/ui/ProjectLinks";
import ProjectDiagram from "@/components/ui/ProjectDiagram";
export default function FeaturedProjects() {
  return (
    <section id="selected-work" className="site-container section">
      <SectionTitle
        eyebrow="01 / Selected work"
        title="Software, from interface to evidence."
        description="Three projects across full-stack development and forensic systems. Explore the problem, implementation, and results."
      />
      <div>
        {projects
          .filter((p) => p.featured)
          .slice(0, 3)
          .map((p, i) => (
            <article className="project-row" key={p.slug}>
              <div className="project-copy">
                <p className="technical-label">
                  0{i + 1} / {p.period}
                </p>
                <h3>{p.shortTitle || p.title}</h3>
                <p>{p.summary}</p>
                <p className="outcome">{p.outcomes[0]}</p>
                <ProjectLinks project={p} showDetails />
              </div>
              <div className="project-visual">
                <ProjectDiagram project={p} />
              </div>
            </article>
          ))}
      </div>
      <Link className="text-link" href="/projects">
        All projects →
      </Link>
    </section>
  );
}
