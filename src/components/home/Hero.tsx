import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
export default function Hero() {
  return (
    <section className="hero site-container">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Software engineering / Digital forensics</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">Backend & Full-Stack Developer</p>
          <p className="hero-summary">{profile.subtitle}</p>
          <p className="hero-position">
            <strong>{profile.currentRole}</strong>
            {profile.organization}
          </p>
          <div className="actions">
            <Link className="action-button action-primary" href="/projects">
              Selected projects ↗
            </Link>
            <a
              className="action-button action-secondary"
              href={profile.resumePath}
              download
            >
              Download resume ↓
            </a>
          </div>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <Link href="/contact">Contact →</Link>
          </div>
        </div>
        <figure className="portrait">
          <Image
            src="/images/profile/profile_img.jpeg"
            alt="Yogesh Kumar Bandhe"
            width={768}
            height={1344}
            preload
            sizes="(max-width:639px) 112px, (max-width:1023px) 28vw, 290px"
          />
          <figcaption>
            Software development & applied research.
            <br />
            NIT Raipur, India.
          </figcaption>
        </figure>
      </div>
      <div className="hero-foot">
        <span>Java / Python / TypeScript</span>
        <Link className="text-link" href="#selected-work">
          Explore selected work ↓
        </Link>
      </div>
    </section>
  );
}
