import ThemeContent from "@/components/theme/ThemeContent";
import OriginalPage from "@/components/original/pages/resume";
import Link from "next/link";
import { profile } from "@/data/profile";
import Timeline from "@/components/home/Timeline";
import Skills from "@/components/home/Skills";
import PageIntro from "@/components/ui/PageIntro";
export default function ResumePage() {
  return (
    <ThemeContent original={<OriginalPage />}>
      <main>
        <PageIntro
          eyebrow="Profile / Resume"
          title="Experience & technical practice"
          description={profile.summary}
        >
          <div className="actions">
            <a
              className="action-button action-primary"
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open resume PDF ↗
            </a>
            <a
              className="action-button action-secondary"
              href={profile.resumePath}
              download
            >
              Download resume ↓
            </a>
          </div>
          <div className="social-links">
            <Link href="/research">Research & achievements →</Link>
            <Link href="/publications">Conference record →</Link>
            <Link href="/contact">Engineering roles & collaboration →</Link>
          </div>
        </PageIntro>
        <Timeline />
        <Skills />
      </main>
    </ThemeContent>
  );
}
