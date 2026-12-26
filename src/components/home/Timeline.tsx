import Link from "next/link";
import { timeline } from "@/data/timeline";
import SectionTitle from "@/components/ui/SectionTitle";
export default function Timeline({ compact = false }: { compact?: boolean }) {
  const entries = [...timeline]
    .reverse()
    .slice(0, compact ? 3 : timeline.length);
  return (
    <section id="experience" className="site-container section">
      <SectionTitle
        eyebrow={compact ? "02 / Experience" : "Experience & education"}
        title={
          compact
            ? "Engineering practice. Research depth."
            : "Professional journey"
        }
      />
      <ol>
        {entries.map((item) => (
          <li className="timeline-row" key={item.year + item.title}>
            <p>{item.year}</p>
            <div>
              <h3>{item.title}</h3>
              <p className="organization">{item.organization}</p>
              <p className="description">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
      {compact && (
        <Link href="/resume#experience" className="text-link">
          Full experience & education →
        </Link>
      )}
    </section>
  );
}
