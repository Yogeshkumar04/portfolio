import ThemeContent from "@/components/theme/ThemeContent";
import OriginalPage from "@/components/original/pages/home";
import Hero from "@/components/home/Hero";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Timeline from "@/components/home/Timeline";
import Skills from "@/components/home/Skills";
import PublicationsPreview from "@/components/home/PublicationsPreview";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <ThemeContent original={<OriginalPage />}>
      <main>
        <Hero />
        <FeaturedProjects />
        <Timeline compact />
        <Skills compact />
        <PublicationsPreview />
        <ContactCTA />
      </main>
    </ThemeContent>
  );
}
