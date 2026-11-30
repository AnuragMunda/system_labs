import { describe, expect, it } from "vitest";

import { aggregateProjectStats } from "./projectsSlice";
import type { BackendArchitecture } from "@/lib/api/architectures";
import type { BackendProject } from "@/lib/api/projects";
import type { SimulationSummary } from "@/lib/api/simulations";

function makeProject(id: string): BackendProject {
  return {
    id,
    ownerId: "user-1",
    name: `Project ${id}`,
    description: null,
    visibility: "PRIVATE",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
}

function makeArchitecture(
  id: string,
  projectId: string,
  nodeCount: number,
): BackendArchitecture {
  return {
    id,
    projectId,
    name: `Architecture ${id}`,
    description: null,
    graph: {
      nodes: Array.from({ length: nodeCount }, (_, index) => ({
        id: `${id}-node-${index}`,
        type: "service",
        name: `Node ${index}`,
        position: { x: index * 10, y: 0 },
        config: {},
      })),
      edges: [],
    },
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
}

function makeSimulation(id: string, architectureId: string): SimulationSummary {
  return {
    id,
    architectureId,
    status: "completed",
    currentTimeMs: 1000,
    durationMs: 1000,
    startedAt: "2026-01-02T00:00:00.000Z",
    completedAt: "2026-01-02T00:00:01.000Z",
    error: null,
    savedAt: "2026-01-02T00:00:02.000Z",
    seed: 1,
    createdAt: "2026-01-02T00:00:00.000Z",
  };
}

describe("aggregateProjectStats", () => {
  it("counts architectures, components, and simulations per project", () => {
    const stats = aggregateProjectStats(
      [makeProject("proj-1"), makeProject("proj-2")],
      [
        makeArchitecture("arch-1", "proj-1", 2),
        makeArchitecture("arch-2", "proj-1", 3),
        makeArchitecture("arch-3", "proj-2", 1),
      ],
      [
        makeSimulation("sim-1", "arch-1"),
        makeSimulation("sim-2", "arch-1"),
        makeSimulation("sim-3", "arch-3"),
        makeSimulation("sim-unknown", "missing-arch"),
      ],
    );

    expect(stats.get("proj-1")).toEqual({
      architectureCount: 2,
      componentCount: 5,
      simulationCount: 2,
    });
    expect(stats.get("proj-2")).toEqual({
      architectureCount: 1,
      componentCount: 1,
      simulationCount: 1,
    });
  });

  it("returns zeroed totals for projects without data", () => {
    const stats = aggregateProjectStats([makeProject("proj-1")], [], []);

    expect(stats.get("proj-1")).toEqual({
      architectureCount: 0,
      componentCount: 0,
      simulationCount: 0,
    });
  });
});
