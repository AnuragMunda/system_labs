// Project Overview page (`/projects/[id]`): the workspace landing tab. Composes
// real project totals, the architecture grid, and the project's recent
// simulations from backend data.
"use client";

import { useMemo } from "react";
import { useWorkspace } from "@/components/workspace/workspace-context";
import { deleteArchitectureApi } from "@/lib/api/architectures";
import { buildArchitectureCards } from "@/data/architecture-view";
import { useSimulationList } from "@/features/simulations/useSimulationList";
import { formatRelativeTime } from "@/lib/utils";
import { ProjectStats } from "@/components/workspace/ProjectStats";
import { ArchitecturesSection } from "@/components/workspace/ArchitecturesSection";
import { RecentSimulations } from "@/components/workspace/RecentSimulations";
import { toast } from "@/lib/utils";

// Renders the full Overview tab content for the current project.
export default function ProjectOverviewPage() {
  const { projectId, project, architectures, reload } = useWorkspace();
  const params = useMemo(() => ({ projectId, limit: 100 }), [projectId]);
  const { items: simulations, total } = useSimulationList(params);

  const cards = buildArchitectureCards(architectures, simulations);
  const componentCount = architectures.reduce(
    (sum, architecture) => sum + architecture.graph.nodes.length,
    0,
  );
  const latestUpdatedAt = [
    project?.updatedAt,
    ...architectures.map((architecture) => architecture.updatedAt),
    ...simulations.map((simulation) => simulation.createdAt),
  ]
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1);
  const lastUpdated = latestUpdatedAt
    ? formatRelativeTime(latestUpdatedAt) || "just now"
    : "—";

  // Deletes an architecture, then refreshes the grid via the context reload.
  async function handleDelete(id: string) {
    try {
      await deleteArchitectureApi(id);
      reload();
    } catch {
      toast("Failed to delete architecture.");
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <ProjectStats
        architectures={architectures.length}
        components={componentCount}
        simulations={total}
        lastUpdated={lastUpdated}
      />

      <ArchitecturesSection
        projectId={projectId}
        cards={cards}
        onCreated={reload}
        onDeleted={handleDelete}
        onUpdated={reload}
        limit={3}
      />

      <RecentSimulations items={simulations.slice(0, 5)} />
    </div>
  );
}
