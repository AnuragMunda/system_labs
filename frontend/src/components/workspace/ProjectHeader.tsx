// Project workspace header: breadcrumb (Projects / {name}), title, description,
// and the real "New Architecture" action.
"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { NewArchitectureDialog } from "./NewArchitectureDialog";

// Renders the workspace header for a single project.
export function ProjectHeader({
  projectId,
  name,
  description,
  onCreated,
}: {
  projectId: string;
  name: string;
  description: string;
  onCreated: () => void;
}) {
  return (
    <header className="flex flex-col gap-4 px-6 py-6">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <Link href="/projects" className="transition-colors hover:text-foreground">
          Projects
        </Link>
        <span className="px-1.5">/</span>
        <span className="text-foreground">{name}</span>
      </nav>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
            {name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {description || "No description provided."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <NewArchitectureDialog
            projectId={projectId}
            onCreated={onCreated}
            trigger={(open) => (
              <button
                type="button"
                onClick={open}
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
              >
                <Plus className="size-4" aria-hidden="true" />
                New Architecture
              </button>
            )}
          />
        </div>
      </div>
    </header>
  );
}
