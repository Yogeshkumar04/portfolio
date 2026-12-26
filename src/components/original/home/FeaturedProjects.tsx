import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectLinks from "@/components/original/ui/ProjectLinks";
import SectionTitle from "@/components/original/ui/SectionTitle";
import { ArrowRight } from "lucide-react";

export default function FeaturedProjects() {
  const selected = projects.filter((project) => project.featured).slice(0, 3);
  return (
    <section
      id="selected-work"
      className="mx-auto max-w-6xl px-6 py-14 md:py-20"
    >
      <SectionTitle
        eyebrow="Selected work"
        title="Software built around real problems"
        description="Two full-stack platforms and a systems tool. Explore the implementation, source code, and verified outcomes."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {selected.map((project, index) => (
          <article
            key={project.slug}
            className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] transition-colors hover:border-cyan-400/25"
          >
            {project.workflow && (
              <div className="border-b border-white/10 bg-cyan-400/[0.035] px-5 py-6">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {index === 2 ? "Analysis workflow" : "Architecture overview"}
                </p>
                <ol
                  className="flex items-center justify-between gap-1"
                  aria-label={`${project.title} overview`}
                >
                  {project.workflow.map((step, stepIndex) => (
                    <li
                      key={step}
                      className="flex min-w-0 flex-1 items-center gap-1"
                    >
                      <span className="flex min-h-14 flex-1 items-center justify-center rounded-xl border border-cyan-400/15 bg-[#0b1c2b] px-1 text-center text-xs font-medium text-cyan-200">
                        {step}
                      </span>
                      {stepIndex < project.workflow!.length - 1 && (
                        <ArrowRight
                          size={12}
                          className="shrink-0 text-slate-500"
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-300">
                {index === 2 ? "Systems engineering" : "Full-stack development"}
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-8 text-white">
                <Link
                  href={`/projects#${project.slug}`}
                  className="hover:text-cyan-200"
                >
                  {project.shortTitle || project.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                {project.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mb-6 mt-5 border-l-2 border-cyan-400/30 pl-3 text-sm leading-6 text-slate-300">
                {project.outcomes[0]}
              </p>
              <div className="mt-auto border-t border-white/10 pt-4">
                <ProjectLinks project={project} showDetails />
              </div>
            </div>
          </article>
        ))}
      </div>
      <Link
        href="/projects"
        className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-300"
      >
        View all {projects.length} projects{" "}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
