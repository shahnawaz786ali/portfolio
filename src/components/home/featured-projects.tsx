import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { InlineCTA } from "@/components/shared/inline-cta";
import { getFeaturedProjects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/project-showcase";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section className="border-t border-border py-section">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A look at the products I've designed and built end-to-end — from database schema to production deployment."
          />
          <CTAButton href="/projects" variant="secondary" className="shrink-0">
            View All Projects
          </CTAButton>
        </div>

        <div className="mt-16 space-y-24 sm:space-y-32">
          {projects.map((project, i) => (
            <ProjectShowcase key={project.slug} project={project} index={i} />
          ))}
        </div>

        <InlineCTA text="Need something like this for your business?" />
      </Container>
    </section>
  );
}
