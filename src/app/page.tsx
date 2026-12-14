import { Hero } from "@/components/home/hero";
import { MetricsSection } from "@/components/home/metrics-section";
import { ServicesPreview } from "@/components/home/services-preview";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { ProcessSection } from "@/components/home/process-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { AboutPreview } from "@/components/home/about-preview";
import { FinalCTA } from "@/components/shared/final-cta";

// Ordered the way a client decides: what you offer → proof you can do it →
// how working together goes → what clients say → who you are → how to start.
export default function Home() {
  return (
    <>
      <Hero />
      <MetricsSection />
      <ServicesPreview />
      <FeaturedProjects />
      <ProcessSection />
      <TestimonialsSection />
      <AboutPreview />
      <FinalCTA />
    </>
  );
}
