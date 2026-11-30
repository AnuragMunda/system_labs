// Dashboard home route (`/dashboard`) — the main workspace overview with a
// personalized greeting, real lab totals, and the most recently updated projects.
import { GreetingHeader } from "@/components/dashboard/greeting-header";
import { LabStats } from "@/components/dashboard/lab-stats";
import { RecentProjects } from "@/components/dashboard/recent-projects";

// Renders the dashboard overview from real backend-backed data.
export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-350 px-6 py-8">
      <GreetingHeader />

      <div className="mt-10">
        <LabStats />
      </div>

      <div className="mt-10">
        <RecentProjects />
      </div>
    </div>
  );
}
