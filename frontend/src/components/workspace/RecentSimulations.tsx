"use client";

// RECENT SIMULATIONS section: the project's latest real runs with their backend
// lifecycle status. The parent supplies the already-fetched summaries.
import Link from "next/link";

import { useWorkspace } from "./workspace-context";
import { SimulationStatusPill } from "@/features/simulations/SimulationStatusPill";
import type { SimulationSummary } from "@/lib/api/simulations";

function formatRelative(iso: string): string {
  const then = new Date(iso).getTime();
  const diff = Date.now() - then;
  if (!Number.isFinite(diff) || diff < 0) return "just now";
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function RecentSimulations({ items }: { items: SimulationSummary[] }) {
  const { projectId, architectures } = useWorkspace();

  const architectureName = (id: string) =>
    architectures.find((architecture) => architecture.id === id)?.name ??
    "Architecture";

  return (
    <section className="flex flex-col gap-4 rounded-md border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Recent Simulations
        </h2>
        <Link
          href={`/projects/${projectId}/simulations`}
          className="text-xs text-primary transition-colors hover:underline"
        >
          View all
        </Link>
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No simulations yet. Open an architecture and run one.
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {items.map((simulation) => (
            <li key={simulation.id}>
              <Link
                href={`/projects/${projectId}/simulations/${simulation.id}`}
                className="flex items-center justify-between gap-3 py-2.5 transition-colors hover:bg-muted/30"
              >
                <div className="flex min-w-0 flex-col">
                  <span className="text-sm font-medium text-foreground">
                    {architectureName(simulation.architectureId)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatRelative(simulation.createdAt)}
                  </span>
                </div>
                <SimulationStatusPill status={simulation.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
