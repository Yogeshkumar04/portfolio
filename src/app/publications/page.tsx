import ThemeContent from "@/components/theme/ThemeContent";
import OriginalPage from "@/components/original/pages/publications";
import { publications } from "@/data/publications";
import PageIntro from "@/components/ui/PageIntro";
import PublicationList from "@/components/ui/PublicationList";
export default function PublicationsPage() {
  return (
    <ThemeContent original={<OriginalPage />}>
      <main>
        <PageIntro
          eyebrow="Research / Conference record"
          title="Papers & presentations"
          description="Work in digital forensics, secure systems, and applied engineering. This record distinguishes authorship from presentation and links to the available certificates."
        />
        <section
          aria-label="Conference papers and presentations"
          className="site-container section"
        >
          <PublicationList papers={publications} />
        </section>
      </main>
    </ThemeContent>
  );
}
