import { Container } from "@/components/ui/container";
import { CTAButton } from "@/components/ui/cta-button";
import { AnimatedSection } from "@/components/shared/animated-section";
import { siteConfig } from "@/lib/site";

export function FinalCTA() {
  return (
    <section className="py-section">
      <Container>
        <AnimatedSection className="glass-panel relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute inset-0 noise-fade" aria-hidden />
          <div
            className="ambient-glow left-1/4 top-0 size-72 -translate-y-1/2 bg-accent/20"
            aria-hidden
          />
          <div
            className="ambient-glow right-1/4 bottom-0 size-72 translate-y-1/2 bg-accent/10"
            aria-hidden
          />
          <div className="relative">
            <h2 className="text-h2 font-semibold text-balance">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-body text-muted text-balance">
              Tell me what you&apos;re building. On a free call we&apos;ll scope it together
              and agree on a clear next step.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <CTAButton
                href={siteConfig.bookingUrl}
                external={siteConfig.bookingUrl.startsWith("http")}
                size="lg"
              >
                Book a free call
              </CTAButton>
              <CTAButton href={siteConfig.whatsappUrl} external variant="secondary" size="lg" icon={false}>
                Message on WhatsApp
              </CTAButton>
            </div>
            <p className="mt-6 text-small text-muted">I reply {siteConfig.responseTime}.</p>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
