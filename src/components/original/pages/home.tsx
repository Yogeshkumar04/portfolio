import Hero from "@/components/original/home/Hero";
import FeaturedProjects from "@/components/original/home/FeaturedProjects";
import Timeline from "@/components/original/home/Timeline";
import Skills from "@/components/original/home/Skills";
import PublicationsPreview from "@/components/original/home/PublicationsPreview";
import ContactCTA from "@/components/original/home/ContactCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedProjects />
      <Timeline compact />
      <Skills compact />
      <PublicationsPreview />
      <ContactCTA />
    </main>
  );
}
