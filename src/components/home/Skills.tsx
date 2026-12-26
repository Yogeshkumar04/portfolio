import Link from "next/link";
import { skills } from "@/data/skills";
import SectionTitle from "@/components/ui/SectionTitle";
export default function Skills({ compact = false }: { compact?: boolean }) {
  return (
    <section id="skills" className="site-container section">
      <SectionTitle
        eyebrow={compact ? "03 / Technical practice" : "Technical toolkit"}
        title="Tools I build with"
      />
      <div className="skills-grid">
        {(compact ? skills.slice(0, 4) : skills).map((group) => (
          <div className="skill-group" key={group.category}>
            <h3>{group.category}</h3>
            <ul>
              {(compact ? group.items.slice(0, 5) : group.items).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {compact && (
        <Link href="/resume#skills" className="text-link mt-6">
          Complete technical toolkit →
        </Link>
      )}
    </section>
  );
}
