import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/testimonials";
import { getProjectBySlug } from "@/data/projects";
import { cn } from "@/lib/utils";

const isDev = process.env.NODE_ENV !== "production";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TestimonialsSection() {
  // Hidden on the live site until there's at least one real quote.
  if (testimonials.length === 0) {
    if (!isDev) return null;
    return (
      <section className="py-section">
        <Container>
          <div className="rounded-card border border-dashed border-accent/50 p-8 text-center">
            <p className="text-small font-medium text-accent">Testimonials (development only)</p>
            <p className="mt-2 text-small text-muted">
              Add real client quotes in <code className="font-mono">src/data/testimonials.ts</code>.
              This section stays hidden in production until then.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-t border-border py-section">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say"
          align="center"
          className="mx-auto"
        />

        <ul
          className={cn(
            "mt-12 grid gap-6",
            testimonials.length > 1 && "md:grid-cols-2",
            testimonials.length > 2 && "lg:grid-cols-3"
          )}
        >
          {testimonials.map((t) => {
            const project = t.projectSlug ? getProjectBySlug(t.projectSlug) : undefined;
            return (
              <li key={t.name}>
                <figure className="flex h-full flex-col rounded-card border border-border bg-surface p-6 sm:p-7">
                  <blockquote className="flex-1 text-body text-foreground">
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                    {t.avatar ? (
                      <Image
                        src={t.avatar}
                        alt=""
                        width={44}
                        height={44}
                        className="size-11 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-small font-semibold text-accent"
                      >
                        {initials(t.name)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-small font-medium">{t.name}</p>
                      <p className="text-caption text-muted">
                        {t.role}, {t.company}
                      </p>
                      {project ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-caption text-accent hover:underline"
                        >
                          {project.title}
                        </Link>
                      ) : null}
                    </div>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
