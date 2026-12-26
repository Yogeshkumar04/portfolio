import Link from "next/link";
import { timeline } from "@/data/timeline";
import SectionTitle from "@/components/original/ui/SectionTitle";

export default function Timeline({ compact = false }: { compact?: boolean }) {
  const entries = compact
    ? [...timeline].reverse().slice(0, 3)
    : [...timeline].reverse();
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <SectionTitle
        eyebrow={compact ? "Experience" : "Experience & education"}
        title={
          compact
            ? "From applied engineering to research"
            : "Professional journey"
        }
      />
      <ol className="relative ml-2 border-l border-cyan-400/20 pl-7 md:pl-9">
        {entries.map((item, index) => (
          <li key={item.year + item.title} className="relative pb-9 last:pb-0">
            <span
              className={`absolute -left-[34px] top-1.5 h-3 w-3 rounded-full border-2 border-[#06111d] md:-left-[42px] ${index === 0 ? "bg-cyan-300 ring-4 ring-cyan-400/10" : "bg-slate-600"}`}
              aria-hidden="true"
            />
            <div className="grid gap-2 md:grid-cols-[180px_1fr] md:gap-8">
              <p className="text-xs font-semibold tracking-wide text-cyan-300 md:pt-1">
                {item.year}
              </p>
              <div>
                <h3 className="text-lg font-semibold text-white md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {item.organization}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                  {item.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      {compact && (
        <Link
          href="/resume#experience"
          className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-cyan-300"
        >
          Full experience & education →
        </Link>
      )}
    </section>
  );
}
