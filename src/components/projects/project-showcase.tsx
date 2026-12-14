import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Hammer, Lock } from "lucide-react";
import { Project } from "@/types";
import { Badge } from "@/components/ui/badge";
import { AnimatedSection } from "@/components/shared/animated-section";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/ui/brand-icons";
import { buttonBase, buttonVariants, buttonSizes } from "@/components/ui/button-styles";
import { ProjectResults, visibleResults } from "./project-results";

const statusMeta = {
  live: { label: "Live", icon: ArrowUpRight },
  private: { label: "Private Project", icon: Lock },
  "in-development": { label: "In Development", icon: Hammer },
} as const;

export function ProjectShowcase({
  project,
  index,
  headingLevel = "h3",
}: {
  project: Project;
  index: number;
  /** h2 on the /projects page (under its h1), h3 under a homepage section heading. */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const hasResults = visibleResults(project.results).length > 0;
  const status = statusMeta[project.status];
  const StatusIcon = status.icon;
  const reversed = index % 2 === 1;
  const href = `/projects/${project.slug}`;

  return (
    <AnimatedSection>
      <article className="group grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* Screenshot in a browser frame */}
        <Link href={href} className={cn("relative block min-w-0 lg:sticky lg:top-28 lg:col-span-7", reversed && "lg:order-2")}>
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-accent/20 to-transparent opacity-50 blur-2xl transition-opacity duration-200 group-hover:opacity-100"
          />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-transform duration-200 group-hover:-translate-y-1.5">
            <div className="flex items-center gap-3 border-b border-border bg-surface-hover px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="mx-auto flex min-w-0 max-w-[65%] flex-1 items-center justify-center gap-1.5 rounded-md bg-background px-3 py-1 text-[11px] text-muted">
                <Lock className="size-3 shrink-0" />
                <span className="truncate">{project.title}</span>
              </div>
              <span className="w-[42px]" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-background">
              {project.coverImage ? (
                <Image
                  src={project.coverImage}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="noise-fade grid-backdrop absolute inset-0 flex items-center justify-center text-xs text-muted">
                  Case study — screenshots available on request
                </div>
              )}
            </div>
          </div>
        </Link>

        {/* Case study: Challenge → Solution → Results → Stack */}
        <div className={cn("min-w-0 lg:col-span-5", reversed && "lg:order-1")}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-small font-semibold text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-10 bg-border" />
            <Badge variant={project.status === "in-development" ? "outline" : "accent"}>
              <StatusIcon className="mr-1.5 size-3" />
              {status.label}
            </Badge>
          </div>

          <Heading className="mt-4 text-h2 font-semibold text-balance">
            <Link href={href} className="transition-colors duration-150 hover:text-accent">
              {project.title}
            </Link>
          </Heading>

          <dl className="mt-5 space-y-4">
            <div>
              <dt className="text-caption font-medium uppercase tracking-[0.15em] text-muted">
                Challenge
              </dt>
              <dd className="mt-1 line-clamp-3 text-small text-foreground/85">{project.problem}</dd>
            </div>
            <div>
              <dt className="text-caption font-medium uppercase tracking-[0.15em] text-muted">
                Solution
              </dt>
              <dd className="mt-1 line-clamp-3 text-small text-foreground/85">{project.solution}</dd>
            </div>
          </dl>

          <div className="mt-5">
            <p className="text-caption font-medium uppercase tracking-[0.15em] text-muted">
              Results
            </p>
            {hasResults ? (
              <ProjectResults results={project.results} className="mt-2" />
            ) : (
              <p className="mt-1 text-small text-foreground/85">{project.outcome}</p>
            )}
          </div>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.technologies.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-caption text-muted"
              >
                {tech}
              </li>
            ))}
            {project.technologies.length > 5 ? (
              <li className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-caption text-muted">
                +{project.technologies.length - 5}
              </li>
            ) : null}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={href}
              className={cn(buttonBase, buttonVariants.secondary, buttonSizes.md, "group/cta")}
            >
              Read case study
              <ArrowRight className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
            </Link>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonBase, buttonVariants.ghost, buttonSizes.md, "px-3")}
              >
                Live site <ArrowUpRight className="size-4" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonBase, buttonVariants.ghost, buttonSizes.md, "px-3")}
              >
                <GithubIcon className="size-4" /> Code
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </AnimatedSection>
  );
}
