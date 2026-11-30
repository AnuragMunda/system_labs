import { describe, expect, it } from "vitest";

import { buildArchitectureCards } from "./architecture-view";
import type { BackendArchitecture } from "@/lib/api/architectures";
import type { SimulationSummary } from "@/lib/api/simulations";

function makeArchitecture(
  overrides: Partial<BackendArchitecture> = {},
): BackendArchitecture {
  return {
    id: "arch-1",
    projectId: "proj-1",
    name: "Payments",
    description: "Payment service",
    graph: {
      nodes: [
        {
          id: "node-1",
          type: "service",
          name: "API",
          position: { x: 0, y: 0 },
          config: {},
        },
        {
          id: "node-2",
          type: "database",
          name: "DB",
          position: { x: 100, y: 0 },
          config: {},
        },
      ],
      edges: [
        {
          id: "edge-1",
          source: "node-1",
          target: "node-2",
          config: {},
        },
      ],
    },
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-02T00:00:00.000Z",
    ...overrides,
  };
}

function makeSimulation(
  overrides: Partial<SimulationSummary> = {},
): SimulationSummary {
  return {
    id: "sim-1",
    architectureId: "arch-1",
    status: "completed",
    currentTimeMs: 1000,
    durationMs: 1000,
    startedAt: "2026-01-03T00:00:00.000Z",
    completedAt: "2026-01-03T00:00:01.000Z",
    error: null,
    savedAt: "2026-01-03T00:00:02.000Z",
    seed: 1,
    createdAt: "2026-01-03T00:00:00.000Z",
    ...overrides,
  };
}

describe("buildArchitectureCards", () => {
  it("uses real graph counts and simulation totals", () => {
    const cards = buildArchitectureCards(
      [makeArchitecture()],
      [
        makeSimulation({ id: "sim-old", createdAt: "2026-01-03T00:00:00.000Z" }),
        makeSimulation({ id: "sim-new", createdAt: "2026-01-04T00:00:00.000Z" }),
      ],
    );

    expect(cards).toHaveLength(1);
    expect(cards[0]).toMatchObject({
      id: "arch-1",
      name: "Payments",
      description: "Payment service",
      componentCount: 2,
      connectionCount: 1,
      simulationCount: 2,
      lastSimulationAt: "2026-01-04T00:00:00.000Z",
    });
    expect(cards[0]?.lastModified).toBeTruthy();
  });

  it("reports zero simulations when none exist", () => {
    const [card] = buildArchitectureCards([makeArchitecture()]);

    expect(card?.simulationCount).toBe(0);
    expect(card?.lastSimulationAt).toBeNull();
  });
});
