import ThemeContent from "@/components/theme/ThemeContent";
import OriginalPage from "@/components/original/pages/contact";
import { profile } from "@/data/profile";
import PageIntro from "@/components/ui/PageIntro";
import EmailActions from "@/components/ui/EmailActions";
export default function ContactPage() {
  return (
    <ThemeContent original={<OriginalPage />}>
      <main>
        <PageIntro
          eyebrow="Contact / Start a conversation"
          title="Let’s connect."
          description="For software engineering opportunities, research discussions, and technical collaboration in digital forensics and trustworthy systems."
        />
        <section className="site-container section">
          <div className="simple-grid">
            <div>
              <h2>Get in touch</h2>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <div className="social-links">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
            <div>
              <p className="eyebrow">Opportunities & collaboration</p>
              <ul className="text-list">
                {[
                  "Software engineering roles",
                  "Research collaborations",
                  "Academic opportunities",
                  "Technical discussions",
                ].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="prose mt-6">
                I’m particularly motivated by work that combines rigorous
                systems thinking, practical engineering, and research impact in
                digital forensics and security.
              </p>
              <div className="mt-8">
                <EmailActions />
              </div>
              <p className="prose mt-4 text-sm">
                Email Me opens your configured email application. You can also
                copy the address into your preferred email service.
              </p>
            </div>
          </div>
        </section>
      </main>
    </ThemeContent>
  );
}
