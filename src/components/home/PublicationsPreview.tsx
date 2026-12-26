import Link from "next/link";
import { publications } from "@/data/publications";
import SectionTitle from "@/components/ui/SectionTitle";
import PublicationList from "@/components/ui/PublicationList";
export default function PublicationsPreview() {
  return (
    <section className="site-container section">
      <SectionTitle
        eyebrow="04 / Research contributions"
        title="Selected conference work"
        description="Digital forensics and applied systems research. Authorship and presentation roles are listed with the supporting certificates."
      />
      <PublicationList papers={publications.slice(0, 2)} />
      <Link className="text-link" href="/publications">
        All {publications.length} papers & presentations →
      </Link>
    </section>
  );
}
