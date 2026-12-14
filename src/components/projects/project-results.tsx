import { ProjectResult } from "@/types";
import { cn } from "@/lib/utils";

const showPlaceholders = process.env.NODE_ENV !== "production";

/** Results that should render: placeholders appear in development only. */
export function visibleResults(results: ProjectResult[]) {
  return results.filter((r) => showPlaceholders || !r.placeholder);
}

export function ProjectResults({
  results,
  className,
}: {
  results: ProjectResult[];
  className?: string;
}) {
  const items = visibleResults(results);
  if (items.length === 0) return null;

  return (
    <dl className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3", className)}>
      {items.map((result) =>
        result.placeholder ? (
          <div
            key={result.label}
            className="flex flex-col-reverse justify-end rounded-control border border-dashed border-accent/50 p-3"
            title="Placeholder: add a real number in src/data/projects.ts (hidden in production)"
          >
            <dt className="mt-1 text-caption text-muted">{result.label}</dt>
            <dd className="text-small font-medium text-accent">+ Add metric</dd>
          </div>
        ) : (
          <div
            key={result.label}
            className="flex flex-col-reverse justify-end rounded-control border border-border bg-surface p-3"
          >
            <dt className="mt-1 text-caption text-muted">{result.label}</dt>
            <dd className="text-h3 font-semibold text-foreground">{result.value}</dd>
          </div>
        )
      )}
    </dl>
  );
}
