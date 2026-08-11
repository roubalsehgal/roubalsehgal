import { BlogSection } from "@/components/blog-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { SiteShell } from "@/components/site-shell";

export default function Home() {
  return (
    <SiteShell>
      <HeroSection />

      <div className="animate-fade-up mt-12 grid gap-12 sm:mt-16 md:mt-20 md:grid-cols-2 md:gap-16 [animation-delay:220ms]">
        <ProjectsSection />
        <BlogSection />
      </div>
    </SiteShell>
  );
}
