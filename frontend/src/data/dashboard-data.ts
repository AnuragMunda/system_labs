// Dashboard view model for projects. Every field is populated from the backend
// (projects, architectures, and saved simulations); there is no seeded data.

// Project visibility — mirrors the backend enum (lowercased for the UI).
export type ProjectVisibility = "private" | "unlisted" | "public";

// A project as rendered by the dashboard and projects library. Counts are
// aggregated from the real architecture and simulation endpoints.
export interface Project {
  id: string;
  name: string;
  description: string;
  visibility: ProjectVisibility;
  owner: string;
  updatedAt: string;
  lastActivity: string;
  architectureCount: number;
  componentCount: number;
  simulationCount: number;
}
