import Link from "next/link";
import EmailActions from "@/components/ui/EmailActions";
export default function ContactCTA() {
  return (
    <section className="site-container contact-callout">
      <div className="contact-grid">
        <div>
          <p className="eyebrow">05 / Contact</p>
          <h2>Let’s discuss your next engineering or research project.</h2>
          <p>
            I’m interested in digital forensics, systems security, storage
            analysis, and research-driven engineering opportunities.
          </p>
        </div>
        <div>
          <EmailActions />
          <Link className="text-link mt-4" href="/contact">
            Contact details →
          </Link>
        </div>
      </div>
    </section>
  );
}
