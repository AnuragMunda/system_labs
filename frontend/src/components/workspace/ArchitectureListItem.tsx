// Compact architecture row for the workspace Architectures tab. Shows the real
// graph counts, simulation total, and modified time, with actions to open the
// editor, view simulations, edit, or delete.
"use client";

import Link from "next/link";
import { useState } from "react";
import { MoreHorizontal, Play, SquareArrowOutUpRight } from "lucide-react";
import { EditArchitectureDialog } from "./EditArchitectureDialog";
import { DeleteArchitectureDialog } from "./DeleteArchitectureDialog";
import type { ArchitectureCardData } from "@/data/architecture-view";

// Renders one architecture as a compact, full-width list row.
export function ArchitectureListItem({
  card,
  projectId,
  onDeleted,
  onUpdated,
}: {
  card: ArchitectureCardData;
  projectId: string;
  onDeleted: (id: string) => void;
  onUpdated: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const editorHref = `/projects/${projectId}/architectures/${card.id}`;
  const simulationsHref = `/projects/${projectId}/simulations`;

  return (
    <article className="flex flex-col gap-3 rounded-md border border-border bg-card p-4 transition-colors hover:border-border-strong sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            {card.name}
          </h3>
          <p className="truncate text-sm text-muted-foreground">
            {card.description || "No description provided."}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:items-end">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
          <span>{card.componentCount} components</span>
          <span>{card.connectionCount} connections</span>
          <span>{card.simulationCount} simulations</span>
          <span>Last modified: {card.lastModified}</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={editorHref}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
          >
            <SquareArrowOutUpRight className="size-3.5" aria-hidden="true" />
            Open
          </Link>
          <Link
            href={simulationsHref}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
          >
            <Play className="size-3.5" aria-hidden="true" />
            Simulations
          </Link>

          <div className="relative">
            <button
              type="button"
              aria-label="Architecture actions"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="cursor-pointer inline-flex size-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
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
                  className="fixed inset-0 z-40"
                />
                <div
                  role="menu"
                  className="absolute bottom-10 right-0 z-50 w-40 overflow-hidden rounded-md border border-border bg-card shadow-lg"
                >
                  <Link
                    href={editorHref}
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="cursor-pointer block w-full px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted"
                  >
                    Open
                  </Link>
                  <Link
                    href={simulationsHref}
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="cursor-pointer block w-full px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted"
                  >
                    Simulations
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setEditOpen(true);
                    }}
                    className="cursor-pointer block w-full px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted"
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
                    className="cursor-pointer block w-full px-3 py-2 text-left text-sm text-danger transition-colors hover:bg-muted"
                  >
                    Delete
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>

        <EditArchitectureDialog
          architecture={{ id: card.id, name: card.name, description: card.description }}
          open={editOpen}
          onClose={() => setEditOpen(false)}
          onUpdated={onUpdated}
        />

        <DeleteArchitectureDialog
          architecture={{ id: card.id, name: card.name }}
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onDeleted={() => onDeleted(card.id)}
        />
      </div>
    </article>
  );
}
