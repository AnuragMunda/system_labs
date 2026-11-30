// Projects store: holds the current user's projects fetched from the backend and
// supports create/update/delete. Per-project counts are aggregated from the real
// architecture and saved-simulation endpoints; no seeded metrics are used.
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Project, ProjectVisibility } from "@/data/dashboard-data";
import {
  createProjectApi,
  deleteProjectApi,
  listProjectsApi,
  updateProjectApi,
  type BackendProject,
  type CreateProjectInput,
  type UpdateProjectInput,
} from "@/lib/api/projects";
import {
  listArchitecturesApi,
  type BackendArchitecture,
} from "@/lib/api/architectures";
import {
  listSimulationsApi,
  type SimulationSummary,
} from "@/lib/api/simulations";
import { formatRelativeTime } from "@/lib/utils";
import type { RootState } from "./index";

// Load state for the projects collection.
export type ProjectsStatus = "idle" | "loading" | "succeeded" | "failed";

// Real per-project totals derived from architectures and saved simulations.
export interface ProjectAggregate {
  architectureCount: number;
  componentCount: number;
  simulationCount: number;
}

const EMPTY_AGGREGATE: ProjectAggregate = {
  architectureCount: 0,
  componentCount: 0,
  simulationCount: 0,
};

// Slice state: the list of projects plus request status/error.
interface ProjectsState {
  items: Project[];
  status: ProjectsStatus;
  error: string | null;
}

const initialState: ProjectsState = {
  items: [],
  status: "idle",
  error: null,
};

// Aggregates real architecture/component/simulation counts per project. Runs
// that reference an architecture outside the fetched page are ignored.
export function aggregateProjectStats(
  projects: BackendProject[],
  architectures: BackendArchitecture[],
  simulations: SimulationSummary[],
): Map<string, ProjectAggregate> {
  const stats = new Map<string, ProjectAggregate>();

  for (const project of projects) {
    stats.set(project.id, { ...EMPTY_AGGREGATE });
  }

  const architectureProject = new Map<string, string>();

  for (const architecture of architectures) {
    architectureProject.set(architecture.id, architecture.projectId);
    const aggregate = stats.get(architecture.projectId);
    if (!aggregate) continue;
    aggregate.architectureCount += 1;
    aggregate.componentCount += architecture.graph.nodes.length;
  }

  for (const simulation of simulations) {
    const projectId = architectureProject.get(simulation.architectureId);
    if (!projectId) continue;
    const aggregate = stats.get(projectId);
    if (aggregate) aggregate.simulationCount += 1;
  }

  return stats;
}

// Maps a backend project to the dashboard view model. `ownerName` comes from the
// authenticated user, since the backend only returns the owner id.
function toProjectView(
  raw: BackendProject,
  ownerName: string,
  aggregate: ProjectAggregate,
): Project {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description ?? "",
    visibility: raw.visibility.toLowerCase() as ProjectVisibility,
    owner: ownerName,
    updatedAt: raw.updatedAt,
    lastActivity: formatRelativeTime(raw.updatedAt) || "just now",
    architectureCount: aggregate.architectureCount,
    componentCount: aggregate.componentCount,
    simulationCount: aggregate.simulationCount,
  };
}

// Loads the user's projects and the real aggregates rendered by the cards.
export const fetchProjects = createAsyncThunk<Project[], void>(
  "projects/fetch",
  async (_, { getState }) => {
    const [raw, architectures, simulations] = await Promise.all([
      listProjectsApi(),
      listArchitecturesApi().catch(() => [] as BackendArchitecture[]),
      listSimulationsApi({ page: 1, limit: 100 }).catch(() => null),
    ]);

    const user = (getState() as RootState).auth.user;
    const ownerName = user?.name ?? "You";
    const stats = aggregateProjectStats(
      raw,
      architectures,
      simulations?.items ?? [],
    );

    return raw.map((project) =>
      toProjectView(project, ownerName, stats.get(project.id) ?? EMPTY_AGGREGATE),
    );
  },
);

// Creates a project and prepends the mapped result to the list.
export const createProject = createAsyncThunk<Project, CreateProjectInput>(
  "projects/create",
  async (input, { getState }) => {
    const raw = await createProjectApi(input);
    const user = (getState() as RootState).auth.user;
    const ownerName = user?.name ?? "You";
    return toProjectView(raw, ownerName, EMPTY_AGGREGATE);
  },
);

// Updates a project's name/description/visibility and replaces the stored item.
// Existing aggregates are preserved because the update endpoint returns only the
// project record.
export const updateProject = createAsyncThunk<
  Project,
  { id: string; input: UpdateProjectInput }
>("projects/update", async ({ id, input }, { getState }) => {
  const state = getState() as RootState;
  const raw = await updateProjectApi(id, input);
  const user = state.auth.user;
  const ownerName = user?.name ?? "You";
  const existing = state.projects.items.find((project) => project.id === id);

  const aggregate: ProjectAggregate = existing
    ? {
        architectureCount: existing.architectureCount,
        componentCount: existing.componentCount,
        simulationCount: existing.simulationCount,
      }
    : EMPTY_AGGREGATE;

  return toProjectView(raw, ownerName, aggregate);
});

// Deletes a project owned by the user; the fulfilled case removes it from the list.
export const deleteProject = createAsyncThunk<void, string>(
  "projects/delete",
  async (id) => {
    await deleteProjectApi(id);
  },
);

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load projects.";
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
        state.status = "succeeded";
      })
      .addCase(createProject.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to create project.";
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
        state.status = "succeeded";
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to update project.";
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.meta.arg);
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(deleteProject.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to delete project.";
      });
  },
});

export default projectsSlice.reducer;
