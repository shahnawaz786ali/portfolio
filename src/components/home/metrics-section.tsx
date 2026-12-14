import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

// Only verifiable numbers. Industries come from the case studies:
// education (LMS, robotics platform, STEM-education workspace),
// structural engineering (steel detailing portal) and global mobility (corporate site).
const metrics = [
  { value: siteConfig.yearsExperience, label: "Years building production software" },
  { value: siteConfig.productsDelivered, label: "Products delivered to clients" },
  { value: "3+", label: "Industries: education, engineering, global mobility" },
];

export function MetricsSection() {
  return (
    <section aria-label="At a glance" className="pb-4">
      <Container>
        <dl className="grid divide-y divide-border rounded-card border border-border bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end gap-1 px-6 py-6 sm:px-8">
              <dt className="text-small text-muted">{metric.label}</dt>
              <dd className="text-h2 font-semibold">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
