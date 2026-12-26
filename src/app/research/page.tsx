import ThemeContent from "@/components/theme/ThemeContent";
import OriginalPage from "@/components/original/pages/research";
import Link from "next/link";
import { profile } from "@/data/profile";
import { publications } from "@/data/publications";
import PageIntro from "@/components/ui/PageIntro";
import SectionTitle from "@/components/ui/SectionTitle";
import PublicationList from "@/components/ui/PublicationList";
const researchAreas = [
  "Digital Forensics & Incident Response",
  "File System Analysis (NTFS, Storage Internals)",
  "Forensic Disk Imaging & Evidence Integrity",
  "Systems Security & Post-Compromise Analysis",
  "Mobile & Embedded System Security",
  "Secure and Auditable Systems",
];

const achievements = [
  "Best Paper Award — ICSCA 2025",
  "Best Paper Award — IATMSI 2025",
  "GATE 2026 Qualified (CSE & DA); GATE 2025 Qualified (CS)",
  "1 published patent",
  "PrepSAT Hackathon — rank 65 of 90,678 (top 0.1%)",
];

export default function ResearchPage() {
  return (
    <ThemeContent original={<OriginalPage />}>
      <main>
        <PageIntro
          eyebrow="Research / Digital forensics"
          title="Reading systems. Preserving evidence."
          description="My work focuses on digital forensics, systems security, and storage-level analysis: forensic soundness, evidence integrity, file system reconstruction, and post-incident investigation."
        />
        <section className="site-container section">
          <SectionTitle
            eyebrow="01 / Research interests"
            title="Systems under investigation"
          />
          <div className="simple-grid">
            <p className="prose">
              {profile.currentRole}
              <br />
              {profile.organization}
            </p>
            <ul className="text-list">
              {researchAreas.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="site-container section">
          <SectionTitle
            eyebrow="02 / Current work"
            title="Forensic acquisition & filesystem analysis"
          />
          <div className="simple-grid">
            <p className="technical-label">
              Storage / Evidence / Reconstruction
            </p>
            <div className="prose">
              <p>{profile.summary}</p>
              <p>
                My research connects raw disk structures, filesystem
                interpretation, evidence acquisition, and practical software
                engineering.
              </p>
              <ul className="text-list">
                {[
                  "Bit-stream acquisition of physical and logical drives",
                  "MD5, SHA-1, and SHA-256 integrity validation",
                  "NTFS structures: $MFT, $Bitmap, and runlists",
                  "Deleted file recovery and metadata reconstruction",
                  "Chain-of-custody logging for forensic soundness",
                  "Structural identification of FAT32, exFAT, NTFS, and EXT4 using machine learning",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link href="/projects" className="text-link">
                Explore the forensic projects →
              </Link>
            </div>
          </div>
        </section>
        <section className="site-container section">
          <SectionTitle
            eyebrow="03 / Conference work"
            title="Research contributions"
          />
          <PublicationList papers={publications} />
        </section>
        <section className="site-container section">
          <SectionTitle
            eyebrow="04 / Recognition"
            title="Achievements & qualifications"
          />
          <div className="simple-grid">
            <p className="prose">
              Awards, qualifications, and the published patent recorded in my
              professional profile.
            </p>
            <ul className="text-list">
              {achievements.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="site-container section">
          <SectionTitle
            eyebrow="05 / Future direction"
            title="Trustworthy forensic systems at scale"
            description="I aim to pursue advanced research in systems security and digital forensics, focusing on large-scale storage analysis, automated evidence reconstruction, and trustworthy forensic frameworks. My long-term goal is to improve the reliability, transparency, and scalability of digital investigations."
          />
        </section>
      </main>
    </ThemeContent>
  );
}
