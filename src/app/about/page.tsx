import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { JourneyTimeline } from "@/components/shared/journey-timeline";
import { SkillCategoryCard } from "@/components/shared/skill-category-card";
import { FinalCTA } from "@/components/shared/final-cta";
import { AnimatedSection, AnimatedStagger } from "@/components/shared/animated-section";
import { ProfileCard } from "@/components/shared/profile-card";
import { GlobeSection } from "@/components/shared/globe-section";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "About",
  description:
    "Md Shahnawaz Ali is a freelance full-stack developer with 8+ years of experience building web apps, internal tools and APIs for businesses.",
  alternates: { canonical: "/about" },
};

const lifecycle = [
  "Understanding business requirements",
  "Designing system architecture",
  "Developing Django backends",
  "Designing REST APIs",
  "Working with PostgreSQL",
  "Implementing Celery and Redis",
  "Building React and Next.js frontends",
  "Deploying applications",
  "Managing Linux servers",
  "Maintaining production applications",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="One developer, from first call to production"
        description="I start by understanding the business problem, and I'm done when the product is running reliably in production."
      />

      <section className="py-section">
        <Container>
          <AnimatedSection className="mb-20">
            <ProfileCard />
          </AnimatedSection>

          <div className="grid gap-12 lg:grid-cols-5">
            <AnimatedSection className="lg:col-span-3">
              <h2 className="text-2xl font-semibold tracking-tight">My Background</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  I&apos;m a Full-Stack Software Developer with 8+ years of experience building
                  scalable web applications, backend systems, REST APIs, and business platforms.
                  I&apos;ve worked across the complete software development lifecycle — system
                  architecture, backend development, frontend development, database design,
                  asynchronous processing, cloud deployment, and production maintenance.
                </p>
                <p>
                  My core strength is Django and Django REST Framework on the backend, paired
                  with PostgreSQL for data modeling and Celery with Redis for background
                  processing. On the frontend, I build with React and Next.js — and I take
                  applications the rest of the way, deploying and maintaining them on Linux
                  servers with Docker, Nginx, and Gunicorn.
                </p>
                <p>
                  What I bring to a project isn&apos;t just code in one part of the stack — it&apos;s
                  ownership of the whole thing, from the first architecture decision to the
                  server it runs on in production.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="lg:col-span-2">
              <div className="glow-border glass-panel p-6 sm:p-7">
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted">
                  What I Handle End-to-End
                </h3>
                <ul className="mt-5 space-y-3">
                  {lifecycle.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-section">
        <Container>
          <SectionHeading
            eyebrow="Journey"
            title="From Backend Code to Production Software"
            description="Each stage building on the last — from backend foundations to owning complete client products."
          />
          <div className="mt-12">
            <JourneyTimeline />
          </div>
        </Container>
      </section>

      <GlobeSection />

      <section className="py-section">
        <Container>
          <SectionHeading
            eyebrow="Skills"
            title="Technology I Work With Daily"
            description="A stack chosen for building and running real production software, not just demos."
          />
          <AnimatedStagger className="mt-12 grid gap-6 lg:grid-cols-3">
            {skillCategories.map((category, i) => (
              <SkillCategoryCard key={category.category} category={category} index={i} />
            ))}
          </AnimatedStagger>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
