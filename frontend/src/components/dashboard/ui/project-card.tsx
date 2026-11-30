// Canonical project card used by both the dashboard's Recent Projects and the
// full Projects page. Every headline number comes from the backend aggregates:
// architecture count, component count, simulation count, and last activity.
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Boxes,
  Clock,
  MoreHorizontal,
  Network,
  Users,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "@/data/dashboard-data";
import { EditProjectDialog } from "@/components/dashboard/edit-project-dialog";
import { DeleteProjectDialog } from "@/components/dashboard/delete-project-dialog";

// Small metric in the stats row: icon + label.
function Stat({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
      <Icon className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}

// Small label showing the persisted project visibility.
function VisibilityBadge({ visibility }: { visibility: Project["visibility"] }) {
  return (
    <span className="shrink-0 rounded-full border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
      {visibility}
    </span>
  );
}

// Footer actions shared by both views: "Open Project" plus an Edit/Delete menu.
function ProjectActions({ project }: { project: Project }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const href = `/projects/${project.id}`;

  return (
    <div className="flex items-center gap-2">
      <Link
        href={href}
        className="inline-flex items-center justify-center rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
      >
        Open Project
      </Link>

      <div className="relative">
        <button
          type="button"
          aria-label="Project actions"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex size-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <MoreHorizontal className="size-4" aria-hidden="true" />
        </button>

        {menuOpen ? (
          <>
            <button
              type="button"
              aria-hidden="true"
              tabIndex={-1}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 cursor-default"
            />
            <div
              role="menu"
              className="absolute bottom-10 right-0 z-50 w-40 overflow-hidden rounded-md border border-border bg-card shadow-lg"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setEditOpen(true);
                }}
                className="block w-full px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted"
              >
                Edit
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setDeleteOpen(true);
                }}
                className="block w-full px-3 py-2 text-left text-sm text-danger transition-colors hover:bg-muted"
              >
                Delete
              </button>
            </div>
          </>
        ) : null}
      </div>

      <EditProjectDialog
        project={project}
        open={editOpen}
        onClose={() => setEditOpen(false)}
      />

      <DeleteProjectDialog
        project={project}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
      />
    </div>
  );
}

// Renders one project as a grid card or list row based on `view`.
export function ProjectCard({
  project,
  view = "grid",
}: {
  project: Project;
  view?: "grid" | "list";
}) {
  const href = `/projects/${project.id}`;

  const stats = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
      <Stat icon={Boxes} label={`${project.architectureCount} architectures`} />
      <Stat icon={Network} label={`${project.componentCount} components`} />
      <Stat icon={Waypoints} label={`${project.simulationCount} simulations`} />
    </div>
  );

  const meta = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <Users className="size-3.5" aria-hidden="true" />
        {project.owner}
      </span>
      <span className="flex items-center gap-1.5">
        <Clock className="size-3.5" aria-hidden="true" />
        {project.lastActivity}
      </span>
    </div>
  );

  if (view === "list") {
    return (
      <article className="group flex items-center gap-4 rounded-md border border-border bg-card p-4 transition-colors hover:border-border-strong">
        <Link href={href} className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-sm font-medium text-foreground">
              {project.name}
            </h3>
            <VisibilityBadge visibility={project.visibility} />
          </div>
          <p className="truncate text-sm text-muted-foreground">
            {project.description}
          </p>
        </Link>

        <div className="hidden shrink-0 flex-col gap-1 border-l border-border pl-4 md:flex">
          {stats}
          {meta}
        </div>

        <ProjectActions project={project} />
      </article>
    );
  }

  return (
    <article className="group flex flex-col rounded-md border border-border bg-card transition-colors hover:border-border-strong">
      <Link href={href} className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-medium text-foreground">{project.name}</h3>
          <VisibilityBadge visibility={project.visibility} />
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-1 space-y-3 border-t border-border pt-3">
          {stats}
          {meta}
        </div>
      </Link>

      <div className="flex items-center justify-between gap-2 border-t border-border px-4 py-3">
        <ProjectActions project={project} />
      </div>
    </article>
  );
}
