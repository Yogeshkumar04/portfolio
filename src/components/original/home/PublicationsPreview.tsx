import Link from "next/link";
import { publications } from "@/data/publications";
import SectionTitle from "@/components/original/ui/SectionTitle";
import { ArrowRight, FileText } from "lucide-react";

export default function PublicationsPreview() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <SectionTitle
          eyebrow="Research"
          title="Selected conference work"
          description="Digital forensics and applied systems research, supported by presentation certificates."
        />
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
          2 Best Paper Awards
        </span>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {publications.slice(0, 2).map((paper) => (
          <article
            key={paper.title}
            className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 md:p-8"
          >
            <div className="flex items-center gap-3 text-sm text-cyan-300">
              <FileText size={18} aria-hidden="true" />
              <span>{paper.year} · Conference presentation</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold leading-8 text-white">
              {paper.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              {paper.venue}
            </p>
            {paper.note && (
              <p className="mt-4 text-xs leading-6 text-slate-300">
                {paper.note}
              </p>
            )}
            {paper.certificatePath && (
              <a
                href={paper.certificatePath}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-cyan-300"
                aria-label={`View certificate for ${paper.title}`}
              >
                View certificate ↗
              </a>
            )}
          </article>
        ))}
      </div>
      <Link
        href="/publications"
        className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-300"
      >
        Browse all {publications.length} papers & presentations{" "}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
