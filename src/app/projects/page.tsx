import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { FinalCTA } from "@/components/shared/final-cta";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies of products I built end to end for clients: learning platforms, HR and employee workspaces, engineering tools and business websites.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Selected Projects"
        description="Products I've taken from requirements to production — covering backend architecture, REST APIs, frontend development, and deployment."
      />

      <section className="py-section">
        <Container>
          <div className="space-y-24 sm:space-y-32">
            {projects.map((project, i) => (
              <ProjectShowcase key={project.slug} project={project} index={i} headingLevel="h2" />
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
