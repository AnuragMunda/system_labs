// Real project totals shown at the top of the workspace Overview. Every value
// is derived from the project's architectures and saved simulations.
import { Boxes, Clock, Network, Waypoints, type LucideIcon } from "lucide-react";

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: LucideIcon;
  value: number | string;
  label: string;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-md border border-border bg-card px-4 py-3">
      <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-muted-foreground">
        <Icon className="size-3.5" aria-hidden="true" />
        {label}
      </span>
      <span className="text-xl font-semibold tracking-tight text-foreground">
        {value}
      </span>
    </div>
  );
}

export function ProjectStats({
  architectures,
  components,
  simulations,
  lastUpdated,
}: {
  architectures: number;
  components: number;
  simulations: number;
  lastUpdated: string;
}) {
  return (
    <section aria-labelledby="project-stats-heading" className="flex flex-col gap-4">
      <h2
        id="project-stats-heading"
        className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        Project overview
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat icon={Boxes} value={architectures} label="Architectures" />
        <Stat icon={Network} value={components} label="Components" />
        <Stat icon={Waypoints} value={simulations} label="Simulations" />
        <Stat icon={Clock} value={lastUpdated} label="Last updated" />
      </div>
    </section>
  );
}
