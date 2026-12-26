import Link from "next/link";
import { profile } from "@/data/profile";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
          <br />
          Software engineering / Digital forensics
        </p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <Link href="/contact">Contact →</Link>
        </div>
      </div>
    </footer>
  );
}
