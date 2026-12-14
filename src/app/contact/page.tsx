import type { Metadata } from "next";
import { Mail, Clock, Phone, MessageCircle, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { AnimatedSection } from "@/components/shared/animated-section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell me about your project or message me on WhatsApp. I build web apps, SaaS platforms and APIs for businesses, and I reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

// The booking card only appears once bookingUrl points at a real scheduler;
// while it is "/contact" it would link to this same page.
const bookingCard = siteConfig.bookingUrl.startsWith("http")
  ? [{ icon: CalendarDays, label: "Book a free call", value: "Pick a time that suits you", href: siteConfig.bookingUrl }]
  : [];

const infoCards = [
  ...bookingCard,
  { icon: MessageCircle, label: "WhatsApp", value: siteConfig.phone, href: siteConfig.whatsappUrl },
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
  },
  { icon: Clock, label: "Response time", value: `I reply ${siteConfig.responseTime}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell me about your project"
        description={`Four quick fields, or message me on WhatsApp. I reply ${siteConfig.responseTime}.`}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <AnimatedSection className="lg:col-span-3">
              <ContactForm />
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="space-y-6 lg:col-span-2">
              {infoCards.map((card) => (
                <div key={card.label} className="glow-border glass-panel p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <card.icon className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{card.label}</p>
                      {card.href ? (
                        <a
                          href={card.href}
                          {...(card.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="text-sm text-muted transition-colors hover:text-accent"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="text-sm text-muted">{card.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </AnimatedSection>
          </div>
        </Container>
      </section>
    </>
  );
}
