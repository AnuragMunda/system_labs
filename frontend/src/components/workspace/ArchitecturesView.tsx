// Architectures tab view: section header (title + tagline + "New Architecture"),
// a search/sort toolbar, and a searchable/sortable list of architecture rows.
// Reads architectures, project, and real simulation totals from the backend.
"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useWorkspace } from "./workspace-context";
import { buildArchitectureCards } from "@/data/architecture-view";
import { useSimulationList } from "@/features/simulations/useSimulationList";
import { deleteArchitectureApi } from "@/lib/api/architectures";
import { ArchitectureListItem } from "./ArchitectureListItem";
import { toast } from "@/lib/utils";

// Sort options surfaced in the toolbar dropdown.
const SORT_OPTIONS: {
  value: "recent" | "name" | "components" | "simulations";
  label: string;
}[] = [
  { value: "recent", label: "Recently modified" },
  { value: "name", label: "Name" },
  { value: "components", label: "Components" },
  { value: "simulations", label: "Simulations" },
];

// Renders the full Architectures tab for the current project.
export function ArchitecturesView() {
  const { projectId, architectures, reload } = useWorkspace();
  const [query, setQuery] = useState("");
  const [sort, setSort] =
    useState<(typeof SORT_OPTIONS)[number]["value"]>("recent");

  const params = useMemo(() => ({ projectId, limit: 100 }), [projectId]);
  const { items: simulations } = useSimulationList(params);

  // Merge real simulation totals into each architecture card, then filter + sort.
  const items = useMemo(() => {
    const cards = buildArchitectureCards(architectures, simulations);

    const q = query.trim().toLowerCase();
    const filtered = cards.filter(
      (card) =>
        !q ||
        card.name.toLowerCase().includes(q) ||
        card.description.toLowerCase().includes(q),
    );

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "name":
          return a.name.localeCompare(b.name);
        case "components":
          return b.componentCount - a.componentCount;
        case "simulations":
          return b.simulationCount - a.simulationCount;
        case "recent":
        default:
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
      }
    });
  }, [architectures, simulations, query, sort]);

  async function handleDelete(id: string) {
    try {
      await deleteArchitectureApi(id);
      reload();
    } catch {
      toast("Failed to delete architecture.");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Architectures
          </h1>
          <p className="text-sm text-muted-foreground">
            Different designs for your system.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search architectures..."
              aria-label="Search architectures"
              className="w-full rounded-sm border border-border bg-card py-1.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors hover:border-border-strong focus:border-border-strong focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="arch-sort">
              Sort architectures
            </label>
            <select
              id="arch-sort"
              value={sort}
              onChange={(event) =>
                setSort(
                  event.target.value as (typeof SORT_OPTIONS)[number]["value"],
                )
              }
              className="rounded-sm border border-border bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors hover:border-border-strong focus:border-border-strong focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="rounded-md border border-dashed border-border px-4 py-12 text-center text-sm text-muted-foreground">
          No architectures match your search.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((card) => (
            <ArchitectureListItem
              key={card.id}
              card={card}
              projectId={projectId}
              onDeleted={handleDelete}
              onUpdated={reload}
            />
          ))}
        </div>
      )}
    </div>
  );
}
