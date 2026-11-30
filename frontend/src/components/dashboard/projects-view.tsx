// Projects page body: header with the "New Project" CTA, a toolbar for
// search / sort / grid-list toggle, and a grid or list of ProjectCards.
// Projects and their real counts are fetched from the backend; toolbar controls
// are client-side.
"use client";

import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import { ProjectCard } from "./ui/project-card";
import { NewProjectDialog } from "./new-project-dialog";
import { fetchProjects } from "@/store/projectsSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

// Sort options surfaced in the Sort dropdown. All values are real backend data.
const SORT_OPTIONS = [
  { value: "activity", label: "Last activity" },
  { value: "name", label: "Name" },
  { value: "components", label: "Components" },
  { value: "simulations", label: "Simulations" },
] as const;

// Renders the Projects header, toolbar, and project grid/list.
export function ProjectsView() {
  const dispatch = useAppDispatch();
  const projects = useAppSelector((state) => state.projects.items);
  const status = useAppSelector((state) => state.projects.status);

  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<(typeof SORT_OPTIONS)[number]["value"]>("activity");
  const [view, setView] = useState<"grid" | "list">("grid");

  // Refresh the project list (and its real aggregates) on mount so counts stay
  // current after architectures or simulations change elsewhere.
  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // Filter by search term, then sort by the selected real-data key.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = projects.filter(
      (project) =>
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q),
    );

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "name":
          return a.name.localeCompare(b.name);
        case "components":
          return b.componentCount - a.componentCount;
        case "simulations":
          return b.simulationCount - a.simulationCount;
        case "activity":
        default:
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
      }
    });
  }, [projects, query, sort]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
            Projects
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Your system laboratories.
          </p>
        </div>

        <NewProjectDialog />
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
            placeholder="Search projects"
            aria-label="Search projects"
            className="w-full rounded-sm border border-border bg-card py-1.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors hover:border-border-strong focus:border-border-strong focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="sort">
            Sort projects
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) =>
              setSort(event.target.value as (typeof SORT_OPTIONS)[number]["value"])
            }
            className="rounded-sm border border-border bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors hover:border-border-strong focus:border-border-strong focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                Sort: {option.label}
              </option>
            ))}
          </select>

          <div
            role="group"
            aria-label="Toggle view"
            className="flex items-center rounded-sm border border-border"
          >
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
              className={`flex size-8 items-center justify-center transition-colors ${
                view === "grid"
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
              className={`flex size-8 items-center justify-center border-l border-border transition-colors ${
                view === "list"
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {status === "loading" && projects.length === 0 ? (
        <p className="rounded-md border border-dashed border-border px-4 py-12 text-center text-sm text-muted-foreground">
          Loading projects…
        </p>
      ) : projects.length === 0 ? (
        <p className="rounded-md border border-dashed border-border px-4 py-12 text-center text-sm text-muted-foreground">
          You don&apos;t have any projects yet.
        </p>
      ) : visible.length === 0 ? (
        <p className="rounded-md border border-dashed border-border px-4 py-12 text-center text-sm text-muted-foreground">
          No projects match your search.
        </p>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} view="grid" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} view="list" />
          ))}
        </div>
      )}
    </div>
  );
}
