import Link from "next/link";
import { skills } from "@/data/skills";
import SectionTitle from "@/components/original/ui/SectionTitle";

export default function Skills({ compact = false }: { compact?: boolean }) {
  const groups = compact ? skills.slice(0, 4) : skills;
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <SectionTitle
        eyebrow="Technical toolkit"
        title={compact ? "Tools I build with" : "Skills & technologies"}
      />
      <div
        className={`grid gap-4 sm:grid-cols-2 ${compact ? "lg:grid-cols-4" : ""}`}
      >
        {groups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:p-6"
          >
            <h3 className="mb-4 text-base font-semibold text-white">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(compact ? group.items.slice(0, 5) : group.items).map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {compact && (
        <Link
          href="/resume#skills"
          className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-cyan-300"
        >
          View complete technical toolkit →
        </Link>
      )}
    </section>
  );
}
