// Real lab-level totals shown on the dashboard home. Values are summed from the
// projects store, which aggregates backend projects, architectures, and saved
// simulations.
"use client";

import { Boxes, FolderKanban, Network, Waypoints, type LucideIcon } from "lucide-react";
import { useAppSelector } from "@/store/hooks";

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: LucideIcon;
  value: number;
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

export function LabStats() {
  const projects = useAppSelector((state) => state.projects.items);

  const totals = projects.reduce(
    (sum, project) => ({
      architectures: sum.architectures + project.architectureCount,
      components: sum.components + project.componentCount,
      simulations: sum.simulations + project.simulationCount,
    }),
    { architectures: 0, components: 0, simulations: 0 },
  );

  return (
    <section aria-labelledby="lab-stats-heading" className="flex flex-col gap-4">
      <h2
        id="lab-stats-heading"
        className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        Lab overview
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat icon={FolderKanban} value={projects.length} label="Projects" />
        <Stat icon={Boxes} value={totals.architectures} label="Architectures" />
        <Stat icon={Network} value={totals.components} label="Components" />
        <Stat icon={Waypoints} value={totals.simulations} label="Simulations" />
      </div>
    </section>
  );
}
