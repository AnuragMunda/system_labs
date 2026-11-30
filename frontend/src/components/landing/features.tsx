// Landing "capabilities" section — a grid of the product's feature tiles.
import {
  Gauge,
  PenTool,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: PenTool,
    title: "Design",
    description: "Visually model your architecture.",
  },
  {
    icon: Waves,
    title: "Simulate",
    description: "Drive your design with configurable request load.",
  },
  {
    icon: Zap,
    title: "Break",
    description: "Tune retries, timeouts, and circuit breakers.",
  },
  {
    icon: Gauge,
    title: "Observe",
    description: "Understand latency, throughput and bottlenecks.",
  },
];

// Features — renders the feature grid from the FEATURES list.
export function Features() {
  return (
    <section id="features" className="border-b border-border">
      <div className="mx-auto max-w-[1600px] px-6 py-20">
        <div className="mb-12 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            Capabilities
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everything you need to reason about a system
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            From first sketch to chaos engineering to optimization — one canvas,
            one source of truth.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group bg-background p-6 transition-colors hover:bg-card"
              >
                <Icon
                  className="size-5 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-sm font-medium text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-accent/80">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
