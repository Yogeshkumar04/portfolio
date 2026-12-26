import ThemeContent from "@/components/theme/ThemeContent";
import OriginalPage from "@/components/original/pages/projects";
import { projects } from "@/data/projects";
import PageIntro from "@/components/ui/PageIntro";
import ProjectLinks from "@/components/ui/ProjectLinks";
import ProjectDiagram from "@/components/ui/ProjectDiagram";
export default function ProjectsPage() {
  return (
    <ThemeContent original={<OriginalPage />}>
      <main>
        <PageIntro
          eyebrow="Engineering / Project index"
          title="Projects & case studies"
          description="Backend services, full-stack applications, forensic tools, and embedded systems. Each project follows the problem through implementation to its documented results."
        />
        <div className="site-container">
          {projects.map((p, i) => (
            <article className="case-study" id={p.slug} key={p.slug}>
              <header className="case-title">
                <p className="eyebrow">
                  {String(i + 1).padStart(2, "0")} / {p.period}
                </p>
                <h2>{p.title}</h2>
              </header>
              <div className="case-grid">
                <aside className="case-sidebar">
                  <p>{p.role}</p>
                  <p>{p.organization}</p>
                  <p>{p.stack.join(" / ")}</p>
                </aside>
                <div className="case-body">
                  <p>{p.summary}</p>
                  <ProjectDiagram project={p} />
                  <h3>The problem</h3>
                  <p>{p.problem}</p>
                  <h3>Implementation</h3>
                  <ul>
                    {p.approach.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <h3>Results & contributions</h3>
                  <ul>
                    {p.outcomes.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <ProjectLinks project={p} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </ThemeContent>
  );
}
