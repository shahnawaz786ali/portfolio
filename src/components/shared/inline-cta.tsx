import { CTAButton } from "@/components/ui/cta-button";
import { siteConfig } from "@/lib/site";

/** A one-line "book a call" prompt placed between homepage sections. */
export function InlineCTA({ text }: { text: string }) {
  return (
    <div className="mt-12 flex flex-col items-start gap-4 rounded-card border border-border bg-surface px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-body font-medium text-balance">{text}</p>
      <CTAButton
        href={siteConfig.bookingUrl}
        external={siteConfig.bookingUrl.startsWith("http")}
        className="shrink-0"
      >
        Book a free call
      </CTAButton>
    </div>
  );
}
