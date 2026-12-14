import Image from "next/image";
import { Container } from "@/components/ui/container";
import { CTAButton } from "@/components/ui/cta-button";
import { LazyHeroScene } from "@/components/three/lazy-hero-scene";
import { FloatingTechCards } from "@/components/home/floating-tech-cards";
import { siteConfig } from "@/lib/site";

// Staggered CSS entrance — visible without JavaScript.
const rise = (delayMs: number) => ({ animationDelay: `${delayMs}ms` });

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:flex lg:min-h-screen lg:items-center lg:pt-28">
      <div className="absolute inset-0 grid-backdrop" aria-hidden />
      <div
        className="ambient-glow left-[-10%] top-[5%] size-[420px] bg-accent/20"
        aria-hidden
      />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <p
            className="animate-rise-in inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-small text-muted"
            style={rise(0)}
          >
            <span className="size-2 rounded-full bg-success" aria-hidden />
            Available for new projects
          </p>

          <h1
            className="animate-rise-in mt-6 text-display font-semibold text-balance"
            style={rise(60)}
          >
            {siteConfig.hero.headline}
          </h1>

          <p
            className="animate-rise-in mt-5 max-w-xl text-lead text-muted text-pretty"
            style={rise(120)}
          >
            {siteConfig.hero.subheadline}
          </p>

          <div
            className="animate-rise-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={rise(180)}
          >
            <CTAButton
              href={siteConfig.bookingUrl}
              external={siteConfig.bookingUrl.startsWith("http")}
              size="lg"
            >
              Book a free call
            </CTAButton>
            <CTAButton href="/projects" variant="secondary" size="lg" icon={false}>
              View my work
            </CTAButton>
          </div>

          <div
            className="animate-rise-in mt-10 flex items-center gap-3 border-t border-border pt-6"
            style={rise(240)}
          >
            <Image
              src="/Image/profile.jpg"
              alt={`Portrait of ${siteConfig.name}`}
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-full object-cover object-top"
            />
            <p className="text-small text-muted">
              <span className="font-medium text-foreground">{siteConfig.name}</span>
              <span className="block sm:inline">
                <span className="hidden sm:inline"> · </span>
                {siteConfig.yearsExperience} years · {siteConfig.productsDelivered} products delivered
              </span>
            </p>
          </div>
        </div>

        <div className="relative hidden aspect-square lg:block" aria-hidden>
          <LazyHeroScene />
          <FloatingTechCards />
        </div>
      </Container>
    </section>
  );
}
