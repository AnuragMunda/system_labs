// Real-data view model for architectures rendered in the project workspace.
// Identity, graph counts, modified time, and simulation totals all come from the
// backend; no enrichment or seeded metrics are applied.

import type { BackendArchitecture } from "@/lib/api/architectures";
import type { SimulationSummary } from "@/lib/api/simulations";
import { formatRelativeTime } from "@/lib/utils";

// A single architecture as rendered by the workspace cards and list rows.
export interface ArchitectureCardData {
  id: string;
  name: string;
  description: string;
  componentCount: number;
  connectionCount: number;
  simulationCount: number;
  lastSimulationAt: string | null;
  lastModified: string;
  updatedAt: string;
}

// Merges real architectures with their real saved simulation runs into view models.
export function buildArchitectureCards(
  architectures: BackendArchitecture[],
  simulations: SimulationSummary[] = [],
): ArchitectureCardData[] {
  const runsByArchitecture = new Map<string, SimulationSummary[]>();

  for (const simulation of simulations) {
    const runs = runsByArchitecture.get(simulation.architectureId);
    if (runs) runs.push(simulation);
    else runsByArchitecture.set(simulation.architectureId, [simulation]);
  }

  return architectures.map((architecture) => {
    const runs = runsByArchitecture.get(architecture.id) ?? [];
    let latest: SimulationSummary | null = null;

    for (const run of runs) {
      if (!latest || run.createdAt > latest.createdAt) latest = run;
    }

    return {
      id: architecture.id,
      name: architecture.name,
      description: architecture.description ?? "",
      componentCount: architecture.graph.nodes.length,
      connectionCount: architecture.graph.edges.length,
      simulationCount: runs.length,
      lastSimulationAt: latest?.createdAt ?? null,
      lastModified: formatRelativeTime(architecture.updatedAt) || "just now",
      updatedAt: architecture.updatedAt,
    };
  });
}
